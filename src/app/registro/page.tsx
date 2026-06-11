import { AuthCard } from "@/components/auth/auth-card";
import { SiteHeader } from "@/components/layout/site-header";

export default function RegistroPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto flex max-w-7xl items-center px-5 py-12 sm:px-8 lg:min-h-[calc(100vh-5rem)]">
        <AuthCard mode="register" />
      </main>
    </div>
  );
}
