import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import '@fontsource/inter/400.css'; import '@fontsource/inter/500.css'; import '@fontsource/inter/600.css'; import '@fontsource/inter/700.css';
import '@fontsource/manrope/600.css'; import '@fontsource/manrope/700.css'; import '@fontsource/manrope/800.css';
import './styles/tokens.css'; import './styles/base.css'; import './styles/ui.css';
import { Frame, Workspace } from './components/Frame';
import { Analytics } from './pages/Analytics'; import { BriefPlanner } from './pages/BriefPlanner'; import { Calendar } from './pages/Calendar'; import { ClientDetails } from './pages/ClientDetails'; import { ClientInvoice } from './pages/ClientInvoice'; import { Clients } from './pages/Clients';
import { Copilot } from './pages/Copilot'; import { DailyPlanner } from './pages/DailyPlanner'; import { Finance } from './pages/Finance'; import { Home } from './pages/Home'; import { InvoiceDetails } from './pages/InvoiceDetails'; import { InvoiceForm } from './pages/InvoiceForm'; import { Login } from './pages/Login';
import { Onboarding } from './pages/Onboarding'; import { CrashedPage, PageError } from './pages/PageError'; import { ProjectDetails } from './pages/ProjectDetails'; import { ProjectForm } from './pages/ProjectForm'; import { Projects } from './pages/Projects'; import { ResetPassword } from './pages/ResetPassword';
import { Settings } from './pages/Settings'; import { ShareInvoice } from './pages/ShareInvoice'; import { SignUp } from './pages/SignUp'; import { TaskDetails } from './pages/TaskDetails'; import { Tasks } from './pages/Tasks';

const router = createBrowserRouter([{
  element: <Frame />, errorElement: <div className="rt frame"><CrashedPage /></div>, children: [
    { path: '/signup', element: <SignUp /> }, { path: '/login', element: <Login /> }, { path: '/reset-password', element: <ResetPassword /> }, { path: '/onboarding', element: <Onboarding /> }, { path: '/i/:code/:id', element: <ClientInvoice /> },
    { element: <Workspace />, children: [{ element: <Outlet />, errorElement: <CrashedPage />, children: [
      { path: '/', element: <Home /> }, { path: '/projects', element: <Projects /> }, { path: '/projects/new', element: <ProjectForm /> }, { path: '/projects/:id', element: <ProjectDetails /> }, { path: '/projects/:id/edit', element: <ProjectForm /> },
      { path: '/tasks', element: <Tasks /> }, { path: '/tasks/:id', element: <TaskDetails /> }, { path: '/clients', element: <Clients /> }, { path: '/clients/:id', element: <ClientDetails /> }, { path: '/calendar', element: <Calendar /> },
      { path: '/copilot', element: <Copilot /> }, { path: '/copilot/plan', element: <BriefPlanner /> }, { path: '/copilot/today', element: <DailyPlanner /> },
      { path: '/finance', element: <Finance /> }, { path: '/finance/new', element: <InvoiceForm /> }, { path: '/finance/:id', element: <InvoiceDetails /> }, { path: '/finance/:id/edit', element: <InvoiceForm /> }, { path: '/finance/:id/share', element: <ShareInvoice /> },
      { path: '/analytics', element: <Analytics /> }, { path: '/settings', element: <Settings /> }, { path: '*', element: <PageError /> },
    ] }] },
  ],
}]);
createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />);
