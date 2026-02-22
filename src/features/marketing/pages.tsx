import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { PageContainer } from '../../components/layout/PageContainer';

const LegalSection = ({ title, children }: { title: string; children: string }): JSX.Element => (
  <article className="rounded-lg border bg-white p-6 shadow-sm">
    <h2 className="mb-2 text-xl font-semibold">{title}</h2>
    <p className="text-gray-700">{children}</p>
  </article>
);

const breadcrumb = [{ label: 'الرئيسية', href: '/' }];

export const PrivacyPage = (): JSX.Element => (
  <PageContainer>
    <Breadcrumb items={[...breadcrumb, { label: 'سياسة الخصوصية', href: '/privacy' }]} />
    <p className="text-sm text-gray-500">آخر تحديث: 2026-02-22</p>
    <LegalSection title="سياسة الخصوصية">نحن نحمي بيانات العملاء ونستخدمها فقط لتقديم الخدمة وفق أعلى المعايير.</LegalSection>
  </PageContainer>
);

export const TermsPage = (): JSX.Element => (
  <PageContainer>
    <Breadcrumb items={[...breadcrumb, { label: 'شروط الاستخدام', href: '/terms' }]} />
    <p className="text-sm text-gray-500">آخر تحديث: 2026-02-22</p>
    <LegalSection title="شروط الاستخدام">باستخدامك المنصة، فإنك توافق على شروط الخدمة والدفع والتوصيل.</LegalSection>
  </PageContainer>
);

export const FaqPage = (): JSX.Element => (
  <PageContainer>
    <Breadcrumb items={[...breadcrumb, { label: 'الأسئلة الشائعة', href: '/faqs' }]} />
    <p className="text-sm text-gray-500">آخر تحديث: 2026-02-22</p>
    <details className="rounded-lg border bg-white p-4 shadow-sm">
      <summary className="cursor-pointer font-medium">كيف أتابع طلبي؟</summary>
      <p className="mt-2 text-gray-700">يمكنك متابعة الطلب بشكل لحظي من صفحة الطلبات.</p>
    </details>
  </PageContainer>
);
