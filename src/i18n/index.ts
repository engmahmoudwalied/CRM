import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    ar: {
        translation: {
            // General
            "app_name": "نظام إدارة العملاء العربي",
            "dashboard": "لوحة التحكم",
            "companies": "الشركات",
            "contacts": "جهات الاتصال",
            "deals": "الصفقات",
            "reports": "التقارير",
            "calendar": "التقويم",
            "settings": "الإعدادات",
            "profile": "الملف الشخصي",
            "logout": "تسجيل الخروج",
            "save": "حفظ",
            "cancel": "إلغاء",
            "delete": "حذف",
            "edit": "تعديل",
            "view": "عرض",
            "add": "إضافة",
            "search": "بحث",
            "filter": "تصفية",
            "clear": "مسح",
            
            // Login
            "login_title": "تسجيل الدخول",
            "email": "البريد الإلكتروني",
            "password": "كلمة المرور",
            "remember_me": "تذكرني",
            "forgot_password": "نسيت كلمة المرور؟",
            "login_button": "تسجيل الدخول",
            
            // Dashboard
            "total_companies": "إجمالي الشركات",
            "total_contacts": "إجمالي جهات الاتصال",
            "total_deals": "إجمالي الصفقات",
            "active_deals": "الصفقات النشطة",
            "total_revenue": "إجمالي الإيرادات",
            "recent_companies": "الشركات المضافة حديثاً",
            "recent_deals": "الصفقات الحديثة",
            "deals_by_stage": "الصفقات حسب المرحلة",
            
            // Companies
            "add_company": "إضافة شركة",
            "edit_company": "تعديل شركة",
            "company_name_arabic": "اسم الشركة (عربي)",
            "company_name_english": "اسم الشركة (إنجليزي)",
            "commercial_register": "السجل التجاري",
            "tax_number": "الرقم الضريبي",
            "country": "البلد",
            "city": "المدينة",
            "address_arabic": "العنوان (عربي)",
            "address_english": "العنوان (إنجليزي)",
            "phone": "الهاتف",
            "website": "الموقع الإلكتروني",
            "industry": "المجال",
            "contact_person_arabic": "اسم جهة الاتصال (عربي)",
            "contact_person_english": "اسم جهة الاتصال (إنجليزي)",
            "notes_arabic": "ملاحظات (عربي)",
            "notes_english": "ملاحظات (إنجليزي)",
            
            // Contacts
            "add_contact": "إضافة جهة اتصال",
            "arabic_title": "اللقب (عربي)",
            "english_title": "اللقب (إنجليزي)",
            "arabic_first_name": "الاسم الأول (عربي)",
            "arabic_last_name": "اسم العائلة (عربي)",
            "arabic_father_name": "اسم الأب (عربي)",
            "english_first_name": "الاسم الأول (إنجليزي)",
            "english_last_name": "اسم العائلة (إنجليزي)",
            "position_arabic": "المسمى الوظيفي (عربي)",
            "position_english": "المسمى الوظيفي (إنجليزي)",
            "department": "القسم",
            "mobile": "الجوال",
            "whatsapp": "واتساب",
            "language_preference": "اللغة المفضلة",
            "is_primary": "جهة الاتصال الرئيسية",
            
            // Deals
            "add_deal": "إضافة صفقة",
            "deal_number": "رقم الصفقة",
            "deal_title_arabic": "عنوان الصفقة (عربي)",
            "deal_title_english": "عنوان الصفقة (إنجليزي)",
            "amount": "المبلغ",
            "currency": "العملة",
            "stage": "المرحلة",
            "probability": "احتمالية الإغلاق %",
            "expected_close_date": "تاريخ الإغلاق المتوقع",
            "islamic_finance_compliant": "مطابق للشريعة الإسلامية",
            "finance_type": "نوع التمويل",
            "description_arabic": "الوصف (عربي)",
            "description_english": "الوصف (إنجليزي)",
            "assigned_to": "مُعيّن إلى",
            "stages": {
                "initial": "مبدئي",
                "proposal": "تقديم عرض",
                "negotiation": "تفاوض",
                "final": "نهائي",
                "won": "مكتمل",
                "lost": "فاشل"
            },
            "finance_types": {
                "murabaha": "مرابحة",
                "musharaka": "مشاركة",
                "ijara": "إجارة",
                "salam": "سلم",
                "istisna": "استصناع",
                "other": "أخرى"
            },
            
            // Messages
            "success": "تم بنجاح",
            "error": "خطأ",
            "confirm_delete": "هل أنت متأكد من الحذف؟",
            "no_data": "لا توجد بيانات",
            "loading": "جاري التحميل..."
        }
    },
    en: {
        translation: {
            // General
            "app_name": "Arabic CRM System",
            "dashboard": "Dashboard",
            "companies": "Companies",
            "contacts": "Contacts",
            "deals": "Deals",
            "reports": "Reports",
            "calendar": "Calendar",
            "settings": "Settings",
            "profile": "Profile",
            "logout": "Logout",
            "save": "Save",
            "cancel": "Cancel",
            "delete": "Delete",
            "edit": "Edit",
            "view": "View",
            "add": "Add",
            "search": "Search",
            "filter": "Filter",
            "clear": "Clear",
            
            // Login
            "login_title": "Login",
            "email": "Email",
            "password": "Password",
            "remember_me": "Remember me",
            "forgot_password": "Forgot password?",
            "login_button": "Login",
            
            // Dashboard
            "total_companies": "Total Companies",
            "total_contacts": "Total Contacts",
            "total_deals": "Total Deals",
            "active_deals": "Active Deals",
            "total_revenue": "Total Revenue",
            "recent_companies": "Recent Companies",
            "recent_deals": "Recent Deals",
            "deals_by_stage": "Deals by Stage",
            
            // Companies
            "add_company": "Add Company",
            "edit_company": "Edit Company",
            "company_name_arabic": "Company Name (Arabic)",
            "company_name_english": "Company Name (English)",
            "commercial_register": "Commercial Register",
            "tax_number": "Tax Number",
            "country": "Country",
            "city": "City",
            "address_arabic": "Address (Arabic)",
            "address_english": "Address (English)",
            "phone": "Phone",
            "website": "Website",
            "industry": "Industry",
            "contact_person_arabic": "Contact Person (Arabic)",
            "contact_person_english": "Contact Person (English)",
            "notes_arabic": "Notes (Arabic)",
            "notes_english": "Notes (English)",
            
            // Contacts
            "add_contact": "Add Contact",
            "arabic_title": "Title (Arabic)",
            "english_title": "Title (English)",
            "arabic_first_name": "First Name (Arabic)",
            "arabic_last_name": "Last Name (Arabic)",
            "arabic_father_name": "Father Name (Arabic)",
            "english_first_name": "First Name (English)",
            "english_last_name": "Last Name (English)",
            "position_arabic": "Position (Arabic)",
            "position_english": "Position (English)",
            "department": "Department",
            "mobile": "Mobile",
            "whatsapp": "WhatsApp",
            "language_preference": "Language Preference",
            "is_primary": "Primary Contact",
            
            // Deals
            "add_deal": "Add Deal",
            "deal_number": "Deal Number",
            "deal_title_arabic": "Deal Title (Arabic)",
            "deal_title_english": "Deal Title (English)",
            "amount": "Amount",
            "currency": "Currency",
            "stage": "Stage",
            "probability": "Probability %",
            "expected_close_date": "Expected Close Date",
            "islamic_finance_compliant": "Islamic Finance Compliant",
            "finance_type": "Finance Type",
            "description_arabic": "Description (Arabic)",
            "description_english": "Description (English)",
            "assigned_to": "Assigned To",
            "stages": {
                "initial": "Initial",
                "proposal": "Proposal",
                "negotiation": "Negotiation",
                "final": "Final",
                "won": "Won",
                "lost": "Lost"
            },
            "finance_types": {
                "murabaha": "Murabaha",
                "musharaka": "Musharaka",
                "ijara": "Ijara",
                "salam": "Salam",
                "istisna": "Istisna",
                "other": "Other"
            },
            
            // Messages
            "success": "Success",
            "error": "Error",
            "confirm_delete": "Are you sure you want to delete?",
            "no_data": "No data available",
            "loading": "Loading..."
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem('language') || 'ar',
        fallbackLng: 'ar',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;