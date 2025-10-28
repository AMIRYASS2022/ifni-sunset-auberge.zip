import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tailwind.css';
import IndexPage from './pages/index';
import { I18nProvider, useI18n } from './i18n';
import { HashRouter, Routes, Route, Navigate, Outlet, useParams } from 'react-router-dom';
import PrivacyPage from './pages/Privacy';
import TermsPage from './pages/Terms';

const BOOKING_URL = 'https://www.booking.com/hotel/ma/ifni-sunset.en-gb.html';

function LangLayout() {
  const { lang: routeLang } = useParams();
  const { lang, setLang } = useI18n();
  React.useEffect(() => {
    const allowed = ['en', 'es', 'fr', 'ar'];
    const target = routeLang && allowed.includes(routeLang) ? routeLang : 'en';
    if (target !== lang) setLang(target as any);
  }, [routeLang, lang, setLang]);
  return <Outlet />;
}

function ToDefaultLangHome() {
  const { lang } = useI18n();
  const allowed = ['en', 'es', 'fr', 'ar'];
  const target = allowed.includes(lang) ? lang : 'en';
  return <Navigate to={`/${target}/`} replace />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <HashRouter>
        <Routes>
          {/* Redirect base to current i18n language */}
          <Route path="/" element={<ToDefaultLangHome />} />

          {/* Language-scoped routes */}
          <Route path=":lang/*" element={<LangLayout />}>
            <Route index element={<IndexPage bookingUrl={BOOKING_URL} />} />
            <Route path="privacy" element={<PrivacyPage bookingUrl={BOOKING_URL} />} />
            <Route path="terms" element={<TermsPage bookingUrl={BOOKING_URL} />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<ToDefaultLangHome />} />
        </Routes>
      </HashRouter>
    </I18nProvider>
  </React.StrictMode>
);