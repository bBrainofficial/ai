import { supabase } from '../../services/supabase';

interface RegisterInput {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
}

export const register = async (input: RegisterInput): Promise<void> => {
  const { error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    phone: input.phone,
    options: {
      data: {
        first_name: input.firstName,
        last_name: input.lastName,
        phone: input.phone
      },
      emailRedirectTo: import.meta.env.VITE_AUTH_REDIRECT_URL
    }
  });

  if (error) throw error;
};

export const loginWithEmailOrPhone = async (identifier: string, password: string): Promise<void> => {
  const payload = identifier.includes('@') ? { email: identifier, password } : { phone: identifier, password };
  const { error } = await supabase.auth.signInWithPassword(payload);
  if (error) throw error;
};

export const sendResetEmail = async (email: string): Promise<void> => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: import.meta.env.VITE_AUTH_REDIRECT_URL
  });
  if (error) throw error;
};
