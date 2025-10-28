import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tailwind.css';
import IndexPage from './pages/index';
import { I18nProvider } from './i18n';

const BOOKING_URL = 'https://www.booking.com/hotel/ma/ifni-sunset.en-gb.html';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <IndexPage bookingUrl={BOOKING_URL} />
    </I18nProvider>
  </React.StrictMode>
);