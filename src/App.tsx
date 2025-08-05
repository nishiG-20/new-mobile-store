import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AnimatePresence } from 'framer-motion';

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

const createAppTheme = (isDarkMode: boolean) => createTheme({
  palette: {
    mode: isDarkMode ? 'dark' : 'light',
    primary: {
      main: isDarkMode ? '#bb86fc' : '#6200ea',
      light: isDarkMode ? '#d1c4e9' : '#7c4dff',
      dark: isDarkMode ? '#9c27b0' : '#3700b3',
    },
    secondary: {
      main: isDarkMode ? '#03dac6' : '#ff6f00',
      light: isDarkMode ? '#64ffda' : '#ffb74d',
      dark: isDarkMode ? '#00a693' : '#e65100',
    },
    background: {
      default: isDarkMode ? '#0a0a0a' : '#fafafa',
      paper: isDarkMode ? '#1a1a1a' : '#ffffff',
    },
    text: {
      primary: isDarkMode ? '#ffffff' : '#000000',
      secondary: isDarkMode ? '#b3b3b3' : '#666666',
    },
    error: {
      main: isDarkMode ? '#cf6679' : '#d32f2f',
    },
    warning: {
      main: isDarkMode ? '#ffb74d' : '#ff9800',
    },
    info: {
      main: isDarkMode ? '#81c784' : '#2196f3',
    },
    success: {
      main: isDarkMode ? '#4caf50' : '#4caf50',
    },
    divider: isDarkMode ? '#333333' : '#e0e0e0',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
          border: isDarkMode ? '1px solid #333' : '1px solid #e0e0e0',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: isDarkMode ? '#1a1a1a' : '#6200ea',
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
  },
});

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode

  useEffect(() => {
    // Check for existing user session and theme preference
    const savedUser = localStorage.getItem('user');
    const savedTheme = localStorage.getItem('darkMode');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedTheme !== null) {
      setIsDarkMode(JSON.parse(savedTheme));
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

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('darkMode', JSON.stringify(newTheme));
  };

  const theme = createAppTheme(isDarkMode);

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
          {user && <Navbar user={user} onLogout={handleLogout} isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />}
          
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
