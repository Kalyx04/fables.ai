import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { Home } from './pages/Home';
import { FictionDetail } from './pages/FictionDetail';
import { Reader } from './pages/Reader';
import { WritingDesk } from './pages/WritingDesk';
import { EditorPage } from './pages/EditorPage';
import { Auth } from './pages/Auth';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ flexGrow: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/fiction/:id" element={<FictionDetail />} />
                <Route path="/read/:id" element={<Reader />} />
                <Route path="/desk" element={<WritingDesk />} />
                <Route path="/editor/:id" element={<EditorPage />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/profile/:username" element={<ProfilePage />} />
                <Route path="/settings/profile" element={<SettingsPage />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
