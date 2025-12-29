import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedLayout from "../shared/components/ProtectedLayout";
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

// Lazy-loaded pages
const Dashboard = React.lazy(() => import("../features/dashboard/pages/Dashboard"));
const Companies = React.lazy(() => import("../features/companies/pages/Companies"));
const Deals = React.lazy(() => import("../features/deals/pages/Deals"));
const Contacts = React.lazy(() => import("../features/contacts/pages/Contacts"));
const Reports = React.lazy(() => import("../features/reports/pages/Reports"));
const Settings = React.lazy(() => import("../features/settings/pages/Settings"));
const Customers = React.lazy(() => import("../features/contacts/pages/Customers"));

// Loading fallback
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="text-muted-foreground font-medium">Loading...</p>
    </div>
  </div>
);

// Create a theme for Material-UI
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {/* Protected Routes */}
            <Route path="/" element={<ProtectedLayout />}>
              {/* All pages under dashboard layout */}
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="companies" element={<Companies />} />
              <Route path="deals" element={<Deals />} />
              <Route path="contacts" element={<Contacts />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
              <Route path="customers" element={<Customers />} />
              
              {/* Customer detail view */}
              <Route path="customers/:id" element={<Customers />} />
            </Route>
            
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}

export default App;
