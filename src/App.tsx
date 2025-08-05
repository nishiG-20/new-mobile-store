import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/Dashboard';
import SearchPage from './components/SearchPage';
import AdminPanel from './components/admin/AdminPanel';
import MobilesList from './components/MobilesList';
import TrendingSection from './components/TrendingSection';

// Types
interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        Loading...
      </div>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {user && <Navbar user={user} onLogout={handleLogout} />}
          
          <main style={{ flex: 1 }}>
            <AnimatePresence mode="wait">
              <Routes>
                {!user ? (
                  <>
                    <Route path="/login" element={<Login onLogin={handleLogin} />} />
                    <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                  </>
                ) : (
                  <>
                    <Route path="/" element={<Dashboard user={user} />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/mobiles" element={<MobilesList />} />
                    <Route path="/trending" element={<TrendingSection />} />
                    {user.role === 'admin' && (
                      <Route path="/admin" element={<AdminPanel />} />
                    )}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </>
                )}
              </Routes>
            </AnimatePresence>
          </main>
          
          {user && <Footer />}
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
