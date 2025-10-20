import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Calculator, Baby, Calendar, Plus } from "lucide-react";

const tools = [
  {
    id: 1,
    title: "Simulador de Contracheque",
    icon: Calculator,
    route: "/simulador-contracheque",
    available: true,
    description: "Acesse a ferramenta para simular seu contracheque em tempo real. Imposto de Renda atualizado.",
    bgColor: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    title: "Calculadora de PJ",
    subtitle: "(em construção)",
    icon: Baby,
    message: "Calculadora de PJ em construção. Aguarde as próximas atualizações!",
    available: false,
    bgColor: "from-purple-500 to-purple-600",
  },
  {
    id: 3,
    title: "Calculadora de Saques Atrasados",
    icon: Calendar,
    route: "/calculadora-saques-atrasados",
    available: true,
    description: "Calcule seus valores de saques atrasados com base no período e direitos remuneratórios.",
    bgColor: "from-green-500 to-green-600",
  },
  {
    id: 4,
    title: "Novos Cálculos",
    subtitle: "(em construção)",
    icon: Plus,
    message: "Calculadora em construção. Aguarde as próximas atualizações!",
    available: false,
    bgColor: "from-orange-500 to-orange-600",
  },
];

const Home = () => {
  const navigate = useNavigate();

  const handleNavigation = (tool) => {
    if (tool.available) {
      navigate(tool.route);
    } else {
      navigate("/em-breve", { state: { message: tool.message } });
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-gray-600 max-w-2xl mx-auto">
          Bem-vindo à Calculadora Militar! Escolha uma das ferramentas acima para começar seus cálculos de remuneração militar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool) => (
          <Card
            key={tool.id}
            className={`group cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-0 overflow-hidden ${
              tool.available ? "opacity-100" : "opacity-75"
            }`}
            onClick={() => handleNavigation(tool)}
          >
            <div className={`bg-gradient-to-r ${tool.bgColor} p-6 text-white`}>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <tool.icon className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{tool.title}</h3>
                  {tool.subtitle && (
                    <p className="text-white/80 text-sm">{tool.subtitle}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="p-6 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${tool.available ? 'text-gray-600' : 'text-gray-500'}`}>
                    {tool.available ? tool.description : "Funcionalidade em desenvolvimento"}
                  </p>
                </div>
                <div className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-blue-500 transition-colors" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;