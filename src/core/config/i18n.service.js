// Simple i18n service
/* Base  Code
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

// Simple i18n service
class I18nService {
  constructor() {
    this.currentLang = localStorage.getItem('crm_lang') || 'en';
    this.init();
  }

  init() {
    // Set HTML direction
    document.documentElement.lang = this.currentLang;
    document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // Dispatch event for components
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { lang: this.currentLang } 
    }));
  }

  t(key) {
    const keys = key.split('.');
    let value = translations[this.currentLang];
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    // Fallback to English
    if (value === undefined && this.currentLang !== 'en') {
      value = keys.reduce((obj, k) => obj?.[k], translations.en);
    }
    
    return value !== undefined ? value : key;
  }

  changeLanguage(lang) {
    if (translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('crm_lang', lang);
      this.init();
      return Promise.resolve();
    }
    return Promise.reject(new Error('Language not supported'));
  }

  getCurrentLanguage() {
    return this.currentLang;
  }
}

// Create singleton instance
const i18n = new I18nService();

export { i18n };
*/

































// Create services directory if it doesn't exist
// mkdir src\services

// Then create i18n.js in src/services/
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

// Simple i18n service
class I18nService {
  constructor() {
    this.currentLang = localStorage.getItem('crm_lang') || 'en';
    this.init();
  }

  init() {
    // Set HTML direction
    document.documentElement.lang = this.currentLang;
    document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // Dispatch event for components
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { lang: this.currentLang } 
    }));
  }

  t(key) {
    const keys = key.split('.');
    let value = translations[this.currentLang];
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    // Fallback to English
    if (value === undefined && this.currentLang !== 'en') {
      value = keys.reduce((obj, k) => obj?.[k], translations.en);
    }
    
    return value !== undefined ? value : key;
  }

  changeLanguage(lang) {
    if (translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('crm_lang', lang);
      this.init();
      return Promise.resolve();
    }
    return Promise.reject(new Error('Language not supported'));
  }

  getCurrentLanguage() {
    return this.currentLang;
  }
}

// Create singleton instance
const i18n = new I18nService();

export { i18n };