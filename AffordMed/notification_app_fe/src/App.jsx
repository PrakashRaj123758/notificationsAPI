import React, { useState, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { getTheme } from './style/theme';
import { NotificationProvider } from './state/notificationStore';
import { Header } from './components/Header';
import { NotificationsPage } from './pages/NotificationsPage';
import { PriorityNotificationsPage } from './pages/PriorityNotificationsPage';

function App() {
  const [mode, setMode] = useState(
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleTheme = () => {
    setMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotificationProvider>
        <BrowserRouter>
          <Header toggleTheme={toggleTheme} mode={mode} />
          <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1rem' }}>
            <Routes>
              <Route path="/" element={<NotificationsPage />} />
              <Route path="/priority" element={<PriorityNotificationsPage />} />
            </Routes>
          </main>
        </BrowserRouter>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
