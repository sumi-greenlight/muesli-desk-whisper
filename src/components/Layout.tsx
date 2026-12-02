import { ReactNode } from "react";
import { Mic, FileText, Settings, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
  currentPage?: string;
}

export const Layout = ({ children, currentPage = "record" }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { id: "record", label: "Record", icon: Mic, path: "/" },
    { id: "summaries", label: "Summaries", icon: FileText, path: "/summaries" },
    { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
  ];

  const getCurrentPage = () => {
    if (location.pathname === "/") return "record";
    if (location.pathname === "/summaries") return "summaries";
    if (location.pathname === "/settings") return "settings";
    return "record";
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">Muesli.ai</h1>
            </div>
            
            <nav className="flex items-center gap-2">
              {navItems.map(({ id, label, icon: Icon, path }) => (
                <Button
                  key={id}
                  variant={getCurrentPage() === id ? "default" : "ghost"}
                  size="sm"
                  className="gap-2"
                  onClick={() => navigate(path)}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};