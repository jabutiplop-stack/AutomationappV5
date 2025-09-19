import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      landingPage: "Landing Page",
      aboutUs: "About Us",
      contact: "Contact",
      customerPanel: "Customer Panel",
      
      // Landing Page
      welcomeTitle: "Welcome to Our Platform",
      welcomeSubtitle: "Experience the power of modern web applications with advanced security and user management",
      getStarted: "Get Started",
      learnMore: "Learn More",
      
      // About Us
      aboutUsTitle: "About Us",
      aboutUsContent: "We are a team of passionate developers creating innovative solutions for modern businesses. Our platform provides secure, scalable, and user-friendly applications.",
      
      // Contact
      contactTitle: "Contact Us",
      contactContent: "Get in touch with our team for any questions or support.",
      contactForm: "Contact Form",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      
      // Authentication
      login: "Login",
      logout: "Logout",
      username: "Username",
      password: "Password",
      loginButton: "Sign In",
      loginTitle: "Customer Panel Access",
      loginSubtitle: "Please sign in to access your dashboard",
      
      // Dashboard
      dashboard: "Dashboard",
      customerDashboard: "Customer Dashboard",
      welcomeBack: "Welcome back",
      
      // Admin Panel
      adminPanel: "Admin Panel",
      userManagement: "User Management",
      addUser: "Add User",
      userList: "User List",
      socialAutomation: "Social Automation",
      mailAgent: "Mail Agent",
      
      // User Management
      addUserTitle: "Add New User",
      firstName: "First Name",
      lastName: "Last Name",
      role: "Role",
      user: "User",
      admin: "Administrator",
      permissions: "Permissions",
      socialAutomationAccess: "Social Automation Access",
      mailAgentAccess: "Mail Agent Access",
      createUser: "Create User",
      editUser: "Edit User",
      deleteUser: "Delete User",
      actions: "Actions",
      
      // Common
      save: "Save",
      cancel: "Cancel",
      edit: "Edit",
      delete: "Delete",
      loading: "Loading...",
      success: "Success",
      error: "Error",
      
      // Footer
      footerText: "© 2025 Your Company. All rights reserved.",
      
      // Messages
      loginSuccess: "Login successful",
      loginError: "Invalid credentials",
      userCreated: "User created successfully",
      userUpdated: "User updated successfully",
      userDeleted: "User deleted successfully",
      accessDenied: "Access denied",
    }
  },
  pl: {
    translation: {
      // Navigation
      landingPage: "Strona Główna",
      aboutUs: "O Nas",
      contact: "Kontakt",
      customerPanel: "Panel Klienta",
      
      // Landing Page
      welcomeTitle: "Witaj na Naszej Platformie",
      welcomeSubtitle: "Doświadcz mocy nowoczesnych aplikacji webowych z zaawansowanym bezpieczeństwem i zarządzaniem użytkownikami",
      getStarted: "Rozpocznij",
      learnMore: "Dowiedz Się Więcej",
      
      // About Us
      aboutUsTitle: "O Nas",
      aboutUsContent: "Jesteśmy zespołem pasjonatów programistów tworzących innowacyjne rozwiązania dla nowoczesnych firm. Nasza platforma zapewnia bezpieczne, skalowalne i przyjazne dla użytkownika aplikacje.",
      
      // Contact
      contactTitle: "Kontakt",
      contactContent: "Skontaktuj się z naszym zespołem w przypadku pytań lub wsparcia.",
      contactForm: "Formularz Kontaktowy",
      name: "Imię",
      email: "Email",
      message: "Wiadomość",
      send: "Wyślij Wiadomość",
      
      // Authentication
      login: "Zaloguj",
      logout: "Wyloguj",
      username: "Nazwa użytkownika",
      password: "Hasło",
      loginButton: "Zaloguj się",
      loginTitle: "Dostęp do Panelu Klienta",
      loginSubtitle: "Zaloguj się, aby uzyskać dostęp do swojego panelu",
      
      // Dashboard
      dashboard: "Panel",
      customerDashboard: "Panel Klienta",
      welcomeBack: "Witaj ponownie",
      
      // Admin Panel
      adminPanel: "Panel Administratora",
      userManagement: "Zarządzanie Użytkownikami",
      addUser: "Dodaj Użytkownika",
      userList: "Lista Użytkowników",
      socialAutomation: "Automatyzacja Social Media",
      mailAgent: "Agent Mailowy",
      
      // User Management
      addUserTitle: "Dodaj Nowego Użytkownika",
      firstName: "Imię",
      lastName: "Nazwisko",
      role: "Rola",
      user: "Użytkownik",
      admin: "Administrator",
      permissions: "Uprawnienia",
      socialAutomationAccess: "Dostęp do Automatyzacji Social Media",
      mailAgentAccess: "Dostęp do Agenta Mailowego",
      createUser: "Utwórz Użytkownika",
      editUser: "Edytuj Użytkownika",
      deleteUser: "Usuń Użytkownika",
      actions: "Akcje",
      
      // Common
      save: "Zapisz",
      cancel: "Anuluj",
      edit: "Edytuj",
      delete: "Usuń",
      loading: "Ładowanie...",
      success: "Sukces",
      error: "Błąd",
      
      // Footer
      footerText: "© 2025 Twoja Firma. Wszelkie prawa zastrzeżone.",
      
      // Messages
      loginSuccess: "Logowanie pomyślne",
      loginError: "Nieprawidłowe dane logowania",
      userCreated: "Użytkownik utworzony pomyślnie",
      userUpdated: "Użytkownik zaktualizowany pomyślnie",
      userDeleted: "Użytkownik usunięty pomyślnie",
      accessDenied: "Dostęp zabroniony",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;