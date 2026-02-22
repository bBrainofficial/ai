import type { ReactNode } from 'react';

export const PageContainer = ({ children }: { children: ReactNode }): JSX.Element => (
  <section className="space-y-4">{children}</section>
);
