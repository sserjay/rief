import DashboardHeader from "@/widgets/dashboard-header/dashboard-header";
import Container from "@/components/shared/container";
import Sidebar from "@/widgets/sidebar/sidebar";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-background">
      <DashboardHeader />

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-64 shrink-0 flex-col border-r bg-sidebar md:flex">
          <Sidebar />
        </aside>

        <aside className="fixed inset-x-0 bottom-0 z-10 border-t bg-sidebar md:hidden">
          <Sidebar />
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden pt-4 pb-24 md:pb-4">
          <Container>{children}</Container>
        </main>
      </div>
    </div>
  );
}
