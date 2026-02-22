import { Link } from 'react-router-dom';

export const Breadcrumb = ({ items }: { items: Array<{ label: string; href: string }> }): JSX.Element => (
  <nav className="text-sm text-gray-500">
    <ol className="flex gap-2">
      {items.map((item, idx) => (
        <li key={item.href}>
          <Link to={item.href}>{item.label}</Link>
          {idx < items.length - 1 ? ' / ' : ''}
        </li>
      ))}
    </ol>
  </nav>
);
