import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CustomSwitch } from "@/components/ui/Switch";
import { NumberInputStepper } from "@/components/ui/NumberInputStepper";
import { OPCOES_FUSEX_DEP } from "../data/constantes";
import { Users } from "lucide-react";

const RadioGroupControl = ({ label, value, onValueChange, options, disabled = false }) => (
  <div className="space-y-3">
    <label className="block text-sm font-semibold text-gray-800">{label}</label>
    <div className="flex bg-gray-100 rounded-xl p-1">
      {options.map(opt => (
        <button
          key={opt.value}
          type="button"
          disabled={disabled}
          onClick={() => onValueChange(opt.value)}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            value === opt.value
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-600 hover:text-gray-800"
          } ${disabled && "opacity-50 cursor-not-allowed"}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  </div>
);

const CardDescontos = ({ inputs, setInput }) => {
  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <Users className="h-5 w-5" />
          Descontos e Assistência
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-6">
          <CustomSwitch
            id="dependentes-ir"
            label="Possui dependentes (Imposto de Renda)?"
            checked={inputs.hasDependents}
            onCheckedChange={(val) => {
              setInput("hasDependents", val);
              if (!val) setInput("numberOfDependents", 0);
              else if (val && inputs.numberOfDependents === 0) setInput("numberOfDependents", 1);
            }}
          />
          {inputs.hasDependents && (
            <div className="ml-6">
              <NumberInputStepper
                label="Número de Dependentes"
                value={inputs.numberOfDependents}
                onValueChange={(val) => setInput("numberOfDependents", val)}
                min={1}
                max={20}
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomSwitch
            id="fusex-3"
            label="Contribui com FUSEx (3%)?"
            checked={inputs.contribuiFusex}
            onCheckedChange={(val) => setInput("contribuiFusex", val)}
          />
          <CustomSwitch
            id="pensao-1.5"
            label="Contribui com Pensão Militar (1.5%)?"
            checked={inputs.contribuiPensaoMilitar1_5}
            onCheckedChange={(val) => setInput("contribuiPensaoMilitar1_5", val)}
          />
        </div>

        <div className="space-y-6">
          <CustomSwitch
            id="fusex-dep"
            label="Contribui com FUSEx Dep?"
            checked={inputs.contribuiFusexDep}
            onCheckedChange={(val) => setInput("contribuiFusexDep", val)}
          />
          {inputs.contribuiFusexDep && (
            <div className="ml-6">
              <RadioGroupControl
                label="Percentual FUSEx Dep"
                options={OPCOES_FUSEX_DEP}
                value={inputs.fusexDepPercent}
                onValueChange={(val) => setInput("fusexDepPercent", val)}
              />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <CustomSwitch
            id="pre-escolar"
            label="Recebe assistência pré-escolar?"
            checked={inputs.hasAssistenciaPreEscolar}
            onCheckedChange={(val) => {
              setInput("hasAssistenciaPreEscolar", val);
              if (!val) setInput("numDependentesPreEscolar", 0);
              else if (val && inputs.numDependentesPreEscolar === 0) setInput("numDependentesPreEscolar", 1);
            }}
          />
          {inputs.hasAssistenciaPreEscolar && (
            <div className="ml-6">
              <NumberInputStepper
                label="Nº de dependentes de 0 a 5 anos"
                value={inputs.numDependentesPreEscolar}
                onValueChange={(val) => setInput("numDependentesPreEscolar", val)}
                min={1}
                max={7}
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CardDescontos;