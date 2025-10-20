import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { OPCOES_CATEGORIA, OPCOES_PERIODO } from "../data/constantes";
import { Shield } from "lucide-react";

const CardDadosBasicos = ({ inputs, setInput, pgs }) => {
  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Dados Básicos
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-800">Categoria</label>
            <Select value={inputs.categorySelection} onValueChange={(val) => setInput("categorySelection", val)}>
              <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
              <SelectContent>
                {OPCOES_CATEGORIA.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-800">Posto/Graduação (P/G)</label>
            <Select value={inputs.pgSelection} onValueChange={(val) => {
              setInput("pgSelection", val);
              if (!inputs.receivesPgAboveSalary) {
                setInput("pgRealSelection", val);
                setInput("pgAboveSelection", val);
              }
              if (inputs.organicCompType === "quota") {
                setInput("quotaPgSelection", val);
              }
            }}>
              <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
              <SelectContent>
                {pgs.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-800">Tabela de Soldo (Período)</label>
            <Select value={inputs.periodSelection} onValueChange={(val) => setInput("periodSelection", val)}>
              <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
              <SelectContent>
                {OPCOES_PERIODO.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardDadosBasicos;