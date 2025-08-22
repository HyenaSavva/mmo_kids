import { Suspense } from "react";
import { Outlet, useLocation } from "react-router";

import { Navigation, Footer, Aside } from "@/widgets";
import { PageTransition, ResponsiveWrapper, Spinner } from "@/shared/ui";
import { useAsideToggle } from "@/shared/hooks";

export const AppLayout = () => {
  const location = useLocation();
  const { asideVisibility, toggleAside, swipeHandlers } = useAsideToggle();

  return (
    <ResponsiveWrapper>
      <Aside isOpen={asideVisibility} />
      <div className="flex flex-col flex-1" {...swipeHandlers}>
        <Navigation toggleAside={toggleAside} />
        <main className="flex-1 p-8 overflow-y-auto">
          <Suspense fallback={<Spinner />}>
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </Suspense>
        </main>
        <Footer />
      </div>
    </ResponsiveWrapper>
  );
};
