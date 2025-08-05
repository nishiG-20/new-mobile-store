import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AnimatePresence } from 'framer-motion';
import { Provider } from 'react-redux';

// Redux
import { store } from './store';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { initializeAuth, loginSuccess, logout, User } from './store/slices/authSlice';
import { initializeTheme, toggleTheme } from './store/slices/themeSlice';
import { setUserId, clearUserSession } from './store/slices/cartSlice';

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
import Cart from './components/Cart';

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

function AppContent() {
  const dispatch = useAppDispatch();
  
  useEffect(() => {
    dispatch(initializeAuth());
    dispatch(initializeTheme());
  }, [dispatch]);
  
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);
  const loading = useAppSelector((state) => state.auth.loading);

  useEffect(() => {
    if (user) {
      dispatch(setUserId(user.id));
    } else {
      dispatch(clearUserSession());
    }
  }, [user, dispatch]);

  const handleLogin = (userData: User) => {
    dispatch(loginSuccess(userData));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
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
          {isAuthenticated && user && <Navbar user={user} onLogout={handleLogout} isDarkMode={isDarkMode} onToggleTheme={handleToggleTheme} />}
          <main style={{ flex: 1 }}>
            <AnimatePresence mode="wait">
              <Routes>
                {!isAuthenticated ? (
                  <>
                    <Route path="/login" element={<Login onLogin={handleLogin} />} />
                    <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                  </>
                ) : user ? (
                  <>
                    <Route path="/" element={<Dashboard user={user} />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/mobiles" element={<MobilesList user={user} />} />
                    <Route path="/trending" element={<TrendingSection user={user} />} />
                    {user.role === 'user' && <Route path="/cart" element={<Cart user={user} />} />}
                    {user.role === 'admin' && <Route path="/admin" element={<AdminPanel />} />}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </>
                ) : null}
              </Routes>
            </AnimatePresence>
          </main>
          {isAuthenticated && <Footer />}
        </div>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
