import { Link, useLocation } from "wouter";
import { useGetMe, useLogout } from "@workspace/api-client-react";
import { Building, LayoutDashboard, LogOut, Loader2, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

function SidebarLinks() {
  const [location] = useLocation();

  const links = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/propiedades", label: "Propiedades", icon: Building },
  ];

  return (
    <div className="space-y-1 py-2">
      {links.map((link) => {
        const Icon = link.icon;
        const isActive = location === link.href || (link.href !== "/admin" && location.startsWith(link.href));
        return (
          <Link key={link.href} href={link.href}>
            <span className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
              isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
              <Icon className="h-4 w-4" />
              {link.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: me, isLoading } = useGetMe();
  const [, setLocation] = useLocation();
  const logout = useLogout();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!me) {
    setLocation("/admin/login");
    return null;
  }

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => setLocation("/admin/login")
    });
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]">
      {/* Sidebar for Desktop */}
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-serif font-bold text-lg">
              Inmobiliaria
            </Link>
          </div>
          <div className="flex-1 px-3">
            <SidebarLinks />
          </div>
          <div className="mt-auto p-4 border-t">
            <div className="mb-4 text-sm px-2">
              <p className="font-medium text-foreground truncate">{me.name}</p>
              <p className="text-xs text-muted-foreground truncate">{me.email}</p>
            </div>
            <Button variant="outline" className="w-full justify-start gap-2" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        {/* Header for Mobile */}
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <div className="flex h-14 items-center px-2">
                <Link href="/" className="flex items-center gap-2 font-serif font-bold text-lg">
                  Inmobiliaria
                </Link>
              </div>
              <div className="flex-1">
                <SidebarLinks />
              </div>
              <div className="mt-auto pt-4 border-t">
                <div className="mb-4 text-sm px-2">
                  <p className="font-medium text-foreground truncate">{me.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{me.email}</p>
                </div>
                <Button variant="outline" className="w-full justify-start gap-2" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Cerrar sesión
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex-1" />
        </header>

        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
