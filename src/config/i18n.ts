import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { loadLanguage, persistLanguage } from '../utils/storage';

const resources = {
  ar: {
    translation: {
      common: {
        loading: 'جاري التحميل...',
        save: 'حفظ',
        cancel: 'إلغاء'
      },
      nav: {
        home: 'الرئيسية',
        restaurants: 'المطاعم',
        orders: 'الطلبات',
        admin: 'لوحة التحكم',
        privacy: 'سياسة الخصوصية',
        terms: 'شروط الاستخدام',
        faq: 'الأسئلة الشائعة'
      }
    }
  },
  en: {
    translation: {
      common: {
        loading: 'Loading...',
        save: 'Save',
        cancel: 'Cancel'
      },
      nav: {
        home: 'Home',
        restaurants: 'Restaurants',
        orders: 'Orders',
        admin: 'Admin Panel',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        faq: 'FAQs'
      }
    }
  }
};

const initialLanguage = loadLanguage() ?? 'ar';

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'ar',
  interpolation: { escapeValue: false }
});

document.documentElement.lang = initialLanguage;
document.documentElement.dir = initialLanguage === 'ar' ? 'rtl' : 'ltr';

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  persistLanguage(lng);
});

export default i18n;
