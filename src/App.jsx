import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './lib/theme-provider';
import { ToastProvider } from './components/notifications/ToastProvider';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <ThemeProvider defaultTheme="light" enableSystem={true}>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
