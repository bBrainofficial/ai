create extension if not exists "uuid-ossp";

create type public.user_role as enum ('admin', 'staff', 'user');
create type public.order_status as enum ('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  email text unique not null,
  phone text unique not null,
  role public.user_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.restaurants (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text not null,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default uuid_generate_v4(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default uuid_generate_v4(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  name text not null,
  description text not null,
  price numeric(10,2) not null check (price >= 0),
  image_url text,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null,
  city text not null,
  district text not null,
  street text not null,
  building text,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  address_id uuid references public.addresses(id) on delete set null,
  total_amount numeric(10,2) not null,
  status public.order_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  quantity int not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  order_id uuid references public.orders(id) on delete cascade,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_categories_restaurant_id on public.categories(restaurant_id);
create index idx_products_restaurant_id on public.products(restaurant_id);
create index idx_products_category_id on public.products(category_id);
create index idx_addresses_user_id on public.addresses(user_id);
create index idx_orders_user_id on public.orders(user_id);
create index idx_orders_status on public.orders(status);
create index idx_order_items_order_id on public.order_items(order_id);
create index idx_notifications_user_id on public.notifications(user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger trg_restaurants_updated_at before update on public.restaurants for each row execute function public.set_updated_at();
create trigger trg_categories_updated_at before update on public.categories for each row execute function public.set_updated_at();
create trigger trg_products_updated_at before update on public.products for each row execute function public.set_updated_at();
create trigger trg_addresses_updated_at before update on public.addresses for each row execute function public.set_updated_at();
create trigger trg_orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
create trigger trg_order_items_updated_at before update on public.order_items for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, first_name, last_name, email, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'first_name', ''),
    coalesce(new.raw_user_meta_data->>'last_name', ''),
    coalesce(new.email, ''),
    coalesce(new.phone, ''),
    'user'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.notify_order_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.status is distinct from new.status then
    insert into public.notifications (user_id, order_id, message)
    values (new.user_id, new.id, 'Order status changed to ' || new.status::text);
  end if;
  return new;
end;
$$;

create trigger trg_order_status_notification
after update on public.orders
for each row execute function public.notify_order_status_change();

alter table public.profiles enable row level security;
alter table public.restaurants enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.notifications enable row level security;

create or replace function public.current_role()
returns public.user_role
language sql
stable
as $$
  select role from public.profiles where id = auth.uid();
$$;

create policy "profiles_self_or_admin" on public.profiles
for all using (auth.uid() = id or public.current_role() = 'admin')
with check (auth.uid() = id or public.current_role() = 'admin');

create policy "restaurants_read_all" on public.restaurants
for select using (true);

create policy "restaurants_admin_staff_write" on public.restaurants
for all using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

create policy "categories_read_all" on public.categories
for select using (true);

create policy "categories_admin_staff_write" on public.categories
for all using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

create policy "products_read_all" on public.products
for select using (true);

create policy "products_admin_staff_write" on public.products
for all using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

create policy "addresses_owner" on public.addresses
for all using (auth.uid() = user_id or public.current_role() = 'admin')
with check (auth.uid() = user_id or public.current_role() = 'admin');

create policy "orders_owner_or_staff" on public.orders
for select using (auth.uid() = user_id or public.current_role() in ('admin', 'staff'));

create policy "orders_create_owner" on public.orders
for insert with check (auth.uid() = user_id or public.current_role() in ('admin', 'staff'));

create policy "orders_update_staff" on public.orders
for update using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

create policy "order_items_owner_or_staff" on public.order_items
for select using (
  exists (
    select 1 from public.orders o
    where o.id = order_items.order_id and (o.user_id = auth.uid() or public.current_role() in ('admin', 'staff'))
  )
);

create policy "order_items_insert_owner" on public.order_items
for insert with check (
  exists (
    select 1 from public.orders o
    where o.id = order_items.order_id and (o.user_id = auth.uid() or public.current_role() in ('admin', 'staff'))
  )
);

create policy "notifications_owner_or_staff" on public.notifications
for select using (auth.uid() = user_id or public.current_role() in ('admin', 'staff'));

create policy "notifications_insert_staff" on public.notifications
for insert with check (public.current_role() in ('admin', 'staff'));
