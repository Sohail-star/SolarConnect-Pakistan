import { BrowserRouter } from 'react-router-dom';
import { AppStoreProvider } from './services/appStore';
import { AppRoutes } from './routes/AppRoutes';
import { ToastBanner } from './components/ui/Controls';

export default function App() {
  return (
    <BrowserRouter>
      <AppStoreProvider>
        <AppRoutes />
        <ToastBanner />
      </AppStoreProvider>
    </BrowserRouter>
  );
}
