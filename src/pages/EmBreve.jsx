import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Clock, ArrowLeft } from "lucide-react";

const EmBreve = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message || "Funcionalidade em construção. Aguarde!";

  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-full max-w-md">
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0 rounded-2xl">
          <CardContent className="p-8 text-center space-y-6">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg">
                <Clock className="h-12 w-12 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Em Breve</h2>
            <p className="text-gray-600 text-center leading-relaxed">
              {message}
            </p>
            <Button
              onClick={() => navigate(-1)}
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl shadow-lg transition-all duration-200"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Voltar
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmBreve;