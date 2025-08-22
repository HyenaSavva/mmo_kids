import { createBrowserRouter, Navigate, useLocation } from "react-router";
import { lazy, type ComponentType, type FC } from "react";

import { AppLayout, AuthLayout } from "./layouts";
import { NotFound } from "@/features";
import { QuestPanelDemo } from "@/pages/quest-demo/quest-demo";
import { useAuth } from "@/entities/auth";
import { Spinner } from "@/shared/ui";

const ProfilePage = lazy(() => import("@/pages/profile-page"));
const HomePage = lazy(() => import("@/pages/home-page"));
const MainQuests = lazy(() => import("@/pages/main-quests-page"));
const AuthPage = lazy(() => import("@/pages/auth-page"));
const FamiliesPage = lazy(() => import("@/pages/families-page"));

const AuthGuard: FC<{ Layout: ComponentType }> = ({ Layout }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <Spinner />;
  if (!isAuthenticated)
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;

  return <Layout />;
};

export const router = createBrowserRouter([
  {
    path: "",
    element: <AuthGuard Layout={AppLayout} />,
    children: [
      { path: "main-quests", element: <MainQuests /> },
      { path: "home", element: <HomePage /> },
      { path: "profile", element: <ProfilePage /> },
      { path: "families", element: <FamiliesPage /> },
      { path: "*", element: <NotFound /> },
      { path: "demo", element: <QuestPanelDemo /> },
    ],
  },
  {
    path: "auth",
    element: <AuthLayout />,
    children: [{ path: "", element: <AuthPage /> }],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
