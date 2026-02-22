import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const AppLayout = (): JSX.Element => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = async (): Promise<void> => {
    await i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
  };

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <nav className="flex gap-4 text-sm font-medium">
            <Link to="/">{t('nav.home')}</Link>
            <Link to="/restaurants">{t('nav.restaurants')}</Link>
            <Link to="/orders">{t('nav.orders')}</Link>
            <Link to="/admin">{t('nav.admin')}</Link>
          </nav>
          <button className="rounded border px-3 py-1" onClick={toggleLanguage} type="button">
            {i18n.language === 'ar' ? 'EN' : 'AR'}
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-4">
        <Outlet />
      </main>
      <footer className="border-t bg-white p-4 text-center text-sm text-gray-500">
        <div className="mx-auto flex max-w-7xl justify-center gap-4">
          <Link to="/privacy">{t('nav.privacy')}</Link>
          <Link to="/terms">{t('nav.terms')}</Link>
          <Link to="/faqs">{t('nav.faq')}</Link>
        </div>
      </footer>
    </div>
  );
};
