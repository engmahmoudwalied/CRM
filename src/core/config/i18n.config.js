/* Base  Code
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          // Common
          "welcome": "Welcome",
          "logout": "Logout",
          "dashboard": "Dashboard",
          "companies": "Companies",
          "deals": "Deals",
          "contacts": "Contacts",
          "reports": "Reports",
          "settings": "Settings",
          
          // Deals page
          "deals.title": "Deals",
          "deals.addDeal": "Add New Deal",
          "deals.dealName": "Deal Name",
          "deals.company": "Company",
          "deals.value": "Value",
          "deals.stage": "Stage",
          "deals.closeDate": "Close Date",
          "deals.actions": "Actions",
          
          // Companies page
          "companies.title": "Companies",
          "companies.addCompany": "Add Company",
          "companies.search": "Search companies...",
          "companies.companyName": "Company Name",
          "companies.industry": "Industry",
          "companies.employees": "Employees",
          "companies.revenue": "Revenue",
          "companies.status": "Status",
          
          // Dashboard
          "dashboard.welcome": "Welcome to CRM Dashboard",
          "dashboard.totalRevenue": "Total Revenue",
          "dashboard.totalDeals": "Total Deals",
          "dashboard.activeCompanies": "Active Companies",
          "dashboard.totalContacts": "Total Contacts",
          "dashboard.dealStages": "Deal Stages",
          "dashboard.recentActivities": "Recent Activities"
        }
      }
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
*/






































// If installation succeeds, use this proper i18n configuration
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// the translations
const resources = {
  en: {
    translation: {
      // Common
      "welcome": "Welcome",
      "logout": "Logout",
      "dashboard": "Dashboard",
      "companies": "Companies",
      "deals": "Deals",
      "contacts": "Contacts",
      "reports": "Reports",
      "settings": "Settings",
      
      // Deals page
      "deals.title": "Deals",
      "deals.addDeal": "Add New Deal",
      "deals.dealName": "Deal Name",
      "deals.company": "Company",
      "deals.value": "Value",
      "deals.stage": "Stage",
      "deals.closeDate": "Close Date",
      "deals.actions": "Actions",
      
      // Companies page
      "companies.title": "Companies",
      "companies.addCompany": "Add Company",
      "companies.search": "Search companies...",
      "companies.companyName": "Company Name",
      "companies.industry": "Industry",
      "companies.employees": "Employees",
      "companies.revenue": "Revenue",
      "companies.status": "Status",
      
      // Dashboard
      "dashboard.welcome": "Welcome to CRM Dashboard",
      "dashboard.totalRevenue": "Total Revenue",
      "dashboard.totalDeals": "Total Deals",
      "dashboard.activeCompanies": "Active Companies",
      "dashboard.totalContacts": "Total Contacts",
      "dashboard.dealStages": "Deal Stages",
      "dashboard.recentActivities": "Recent Activities",
      
      // Login
      "login.title": "CRM System",
      "login.subtitle": "Sign in to your account",
      "login.email": "Email Address",
      "login.password": "Password",
      "login.forgotPassword": "Forgot password?",
      "login.signIn": "Sign In",
      "login.noAccount": "Don't have an account?",
      "login.contactAdmin": "Contact administrator"
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;;