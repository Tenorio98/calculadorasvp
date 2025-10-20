import { Outlet, useNavigate } from "react-router-dom";
import { Shield, Settings } from "lucide-react";
import { Button } from "@/components/ui/Button";

const Layout = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-md">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Calculadora Militar
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl"
              onClick={() => navigate("/em-breve", { state: { message: "Configurações em breve." } })}
            >
              <Settings className="h-5 w-5 text-gray-600" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-6">
        <Outlet />
      </main>

      <footer className="mt-12 py-8 text-center border-t border-gray-200/50 bg-white/50">
        <div className="text-xs text-gray-500 space-y-1">
          <p className="font-semibold">Desenvolvido por:</p>
          <p>JADYR TENÓRIO MOTTA - S Ten</p>
          <p>59º BI Mtz | tenorio98@gmail.com</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;