import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CustomSwitch } from "@/components/ui/Switch";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { NumberInputStepper } from "@/components/ui/NumberInputStepper";
import { FileText } from "lucide-react";

const CardPensaoJudicial = ({ inputs, setInput, setPensaoValue }) => {
  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Pensão Judicial
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <CustomSwitch
          id="pensao-judicial"
          label="Paga Pensão Judicial ou Extrajudicial?"
          checked={inputs.hasPensaoJudicial}
          onCheckedChange={(val) => {
            setInput("hasPensaoJudicial", val);
            if (!val) {
              setInput("numPensoesJudiciais", 1);
              setInput("pensaoJudicialValues", [0, 0, 0, 0, 0]);
            }
          }}
        />
        {inputs.hasPensaoJudicial && (
          <div className="space-y-6">
            <NumberInputStepper
              label="Nº Pensões Judiciais"
              value={inputs.numPensoesJudiciais}
              onValueChange={(val) => setInput("numPensoesJudiciais", val)}
              min={1}
              max={5}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: inputs.numPensoesJudiciais }, (_, i) => (
                <div key={i} className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-800">
                    Valor da Pensão Judicial nº {i + 1}
                  </label>
                  <CurrencyInput
                    value={inputs.pensaoJudicialValues[i]}
                    onValueChange={(val) => setPensaoValue(i, val)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CardPensaoJudicial;