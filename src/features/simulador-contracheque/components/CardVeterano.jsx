import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { CustomSwitch } from "@/components/ui/Switch";
import { Star } from "lucide-react";

const CardVeterano = ({ inputs, setInput, pgs }) => {
  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <Star className="h-5 w-5" />
          Opções de Militar Veterano
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <CustomSwitch
          id="pg-acima"
          label="Recebe Soldo por P/G Acima?"
          checked={inputs.receivesPgAboveSalary}
          onCheckedChange={(val) => {
            setInput("receivesPgAboveSalary", val);
            if (!val) {
              setInput("pgRealSelection", inputs.pgSelection);
              setInput("pgAboveSelection", inputs.pgSelection);
            }
          }}
        />
        {inputs.receivesPgAboveSalary && (
          <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-200 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-800">P/G Real (para Ad. Disp.)</label>
                <Select value={inputs.pgRealSelection} onValueChange={(val) => setInput("pgRealSelection", val)}>
                  <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                  <SelectContent>{pgs.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-800">P/G Acima (Soldo e demais adicionais)</label>
                <Select value={inputs.pgAboveSelection} onValueChange={(val) => setInput("pgAboveSelection", val)}>
                  <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                  <SelectContent>{pgs.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomSwitch id="pttc" label="Está contratado como PTTC?" checked={inputs.isPTTC} onCheckedChange={(val) => setInput("isPTTC", val)} />
          <CustomSwitch id="invalidez" label="Recebe Auxílio Invalidez?" checked={inputs.hasAuxilioInvalidez} onCheckedChange={(val) => setInput("hasAuxilioInvalidez", val)} />
          <CustomSwitch id="over65" label="Possui 65 anos ou mais?" checked={inputs.isOver65} onCheckedChange={(val) => setInput("isOver65", val)} />
          <CustomSwitch id="isento-ir" label="É Isento de IR?" checked={inputs.isIsentoIR} onCheckedChange={(val) => setInput("isIsentoIR", val)} />
        </div>
      </CardContent>
    </Card>
  );
};

export default CardVeterano;