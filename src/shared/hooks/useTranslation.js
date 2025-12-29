// src/hooks/useTranslation.js
import { useState, useEffect } from 'react';

const translations = {
  en: {
    welcome: "Welcome to CRM System",
    dashboard: "Dashboard",
    deals: "Deals",
    customers: "Customers",
    reports: "Reports",
    settings: "Settings",
    logout: "Logout",
    language: "Language",
    english: "English",
    arabic: "Arabic",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    search: "Search",
    loading: "Loading...",
    dealName: "Deal Name",
    amount: "Amount",
    stage: "Stage",
    closeDate: "Close Date",
    newDeal: "New Deal",
    actions: "Actions",
    dealStages: {
      prospecting: "Prospecting",
      qualification: "Qualification",
      proposal: "Proposal",
      negotiation: "Negotiation",
      closedWon: "Closed Won",
      closedLost: "Closed Lost"
    }
  },
  ar: {
    welcome: "مرحباً بك في نظام إدارة العلاقات",
    dashboard: "لوحة التحكم",
    deals: "الصفقات",
    customers: "العملاء",
    reports: "التقارير",
    settings: "الإعدادات",
    logout: "تسجيل الخروج",
    language: "اللغة",
    english: "الإنجليزية",
    arabic: "العربية",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    add: "إضافة",
    search: "بحث",
    loading: "جاري التحميل...",
    dealName: "اسم الصفقة",
    amount: "المبلغ",
    stage: "المرحلة",
    closeDate: "تاريخ الإغلاق",
    newDeal: "صفقة جديدة",
    actions: "الإجراءات",
    dealStages: {
      prospecting: "استكشاف",
      qualification: "تأهيل",
      proposal: "اقتراح",
      negotiation: "تفاوض",
      closedWon: "مكتمل - فوز",
      closedLost: "مكتمل - خسارة"
    }
  }
};

export const useTranslation = () => {
  const [lang, setLang] = useState(localStorage.getItem('crm_lang') || 'en');
  
  useEffect(() => {
    const handleStorageChange = () => {
      setLang(localStorage.getItem('crm_lang') || 'en');
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('languageChanged', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChanged', handleStorageChange);
    };
  }, []);
  
  const t = (key) => {
    const keys = key.split('.');
    let value = translations[lang];
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    // Fallback to English
    if (value === undefined && lang !== 'en') {
      value = keys.reduce((obj, k) => obj?.[k], translations.en);
    }
    
    return value !== undefined ? value : key;
  };
  
  const changeLanguage = (newLang) => {
    localStorage.setItem('crm_lang', newLang);
    setLang(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('languageChanged'));
  };
  
  return {
    t,
    i18n: {
      changeLanguage,
      language: lang
    }
  };
};

export default useTranslation;
