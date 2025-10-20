import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CustomSwitch } from "@/components/ui/Switch";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { DollarSign } from "lucide-react";

const CardAtiva = ({ inputs, setInput }) => {
  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Opções Específicas de Militar da Ativa
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-6">
          <CustomSwitch
            id="grat-rep-2"
            label="Recebeu Gratificação de Representação 2% no mês?"
            checked={inputs.hasGratRep2Percent}
            onCheckedChange={(val) => {
              setInput("hasGratRep2Percent", val);
              if (!val) setInput("gratRep2PercentValue", 0);
            }}
          />
          {inputs.hasGratRep2Percent && (
            <div className="ml-6">
              <label className="block text-sm font-semibold text-gray-800 mb-2">Valor da Gratificação (2%)</label>
              <CurrencyInput
                value={inputs.gratRep2PercentValue}
                onValueChange={(val) => setInput("gratRep2PercentValue", val)}
              />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <CustomSwitch
            id="aux-transporte"
            label="Recebe Auxílio-Transporte?"
            checked={inputs.hasAuxilioTransporte}
            onCheckedChange={(val) => {
              setInput("hasAuxilioTransporte", val);
              if (!val) setInput("auxilioTransporteValue", 0);
            }}
          />
          {inputs.hasAuxilioTransporte && (
            <div className="ml-6">
              <label className="block text-sm font-semibold text-gray-800 mb-2">Valor do Auxílio-Transporte</label>
              <CurrencyInput
                value={inputs.auxilioTransporteValue}
                onValueChange={(val) => setInput("auxilioTransporteValue", val)}
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CardAtiva;