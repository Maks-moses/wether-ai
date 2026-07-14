import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardSkeleton } from "../../features/dashboard/components/DashboardSkeleton";
import { DashboardView } from "../../features/dashboard/components/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardView />
    </Suspense>
  );
}
