import { createBrowserRouter, redirect } from "react-router";
import { AppLayout } from "./components/dashboard/AppLayout";
import { HomePage } from "./pages/HomePage";
import { OrdersPage } from "./pages/OrdersPage";
import { OrderDetailPage } from "./pages/OrderDetailPage";
import { AcademicContentPage } from "./pages/AcademicContentPage";
import { FinancePage } from "./pages/FinancePage";
import { ReportsPage } from "./pages/ReportsPage";
import { UsersPage } from "./pages/UsersPage";
import { StudentProfilePage } from "./pages/StudentProfilePage";
import { DoctorProfilePage } from "./pages/DoctorProfilePage";
import { ChatPage } from "./pages/ChatPage";
import { SettingsPage } from "./pages/SettingsPage";
import { NotificationsPage } from "./pages/NotificationsPage";

const toUsers = () => redirect("/users");
const toHome  = () => redirect("/");

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true,               Component: HomePage },
      { path: "orders",            Component: OrdersPage },
      { path: "orders/:id",        Component: OrderDetailPage },
      { path: "content",           Component: AcademicContentPage },
      { path: "finance",           Component: FinancePage },
      { path: "reports",           Component: ReportsPage },
      { path: "users",             Component: UsersPage },
      { path: "users/student/:id", Component: StudentProfilePage },
      { path: "users/doctor/:id",  Component: DoctorProfilePage },
      { path: "chat",              Component: ChatPage },
      { path: "settings",          Component: SettingsPage },
      { path: "notifications",     Component: NotificationsPage },

      // Redirects for old / sidebar routes
      { path: "students",          loader: toUsers },
      { path: "doctors",           loader: toUsers },

      // Catch-all
      { path: "*",                 loader: toHome  },
    ],
  },
]);