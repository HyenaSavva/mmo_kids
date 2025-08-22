import { Suspense, type FC, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { PageTransition, ResponsiveWrapper, Spinner } from "@/shared/ui";
import { useAuth } from "@/entities/auth";

export const AuthLayout: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading } = useAuth();

  const redirectPath = location.state?.from || "/home";

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate, redirectPath]);

  if (isLoading) return <Spinner />;
  if (isAuthenticated) return <Spinner />;

  return (
    <ResponsiveWrapper>
      <main className="flex flex-col p-8 overflow-hidden w-full h-full">
        <Suspense fallback={<Spinner />}>
          <PageTransition
            key={location.pathname}
            className="flex flex-col h-full w-full max-w-sm sm:max-w-md mx-auto justify-center"
          >
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
    </ResponsiveWrapper>
  );
};
