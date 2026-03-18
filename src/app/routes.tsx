import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { ExpensesPage } from './pages/ExpensesPage';
import { ReportPage } from './pages/ReportPage';
import { LoginPage } from './pages/LoginPage';
import { DatabaseViewerPage } from './pages/DatabaseViewerPage';
import { ProtectedRoute } from './pages/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: ExpensesPage },
      { path: 'report', Component: ReportPage },
      { 
        path: 'database', 
        element: (
          <ProtectedRoute requireAdmin>
            <DatabaseViewerPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);