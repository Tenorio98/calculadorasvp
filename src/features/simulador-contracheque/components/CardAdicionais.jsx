import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { CustomSwitch } from "@/components/ui/Switch";
import { Separator } from "@/components/ui/Separator";
import { Calculator } from "lucide-react";
import { 
  OPCOES_HABILITACAO, 
  OPCOES_TEMPO_SERVICO, 
  OPCOES_PERMANENCIA, 
  OPCOES_COMP_ORGANICA,
  OPCOES_TIPO_COMP_ORGANICA,
  OPCOES_COTAS,
  OPCOES_LOCAL_ESPECIAL 
} from "../data/constantes";

// Componente simples para Select com Label
const SelectControl = ({ label, value, onValueChange, placeholder, options, disabled = false }) => (
  <div className="space-y-2">
    <label className="text-sm font-semibold text-gray-800">{label}</label>
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger><SelectValue placeholder={placeholder} /></SelectTrigger>
      <SelectContent>
        {options.map(opt => (
          <SelectItem key={opt.name || opt} value={opt.name || opt}>
            {opt.name || opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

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


const CardAdicionais = ({ inputs, setInput, pgs }) => {
  const isVeterano = inputs.categorySelection === "Militar Veterano";

  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Adicionais e Gratificações
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectControl
            label="Adicional de Habilitação"
            value={inputs.habilitationSelection}
            onValueChange={(val) => setInput("habilitationSelection", val)}
            options={OPCOES_HABILITACAO}
            placeholder="Selecione o curso"
          />
        </div>
        
        <Separator className="my-6" />

        <div className="space-y-6">
          <CustomSwitch
            id="tempo-servico"
            label="Recebe Adicional Tempo de Serviço?"
            checked={inputs.hasTimeService}
            onCheckedChange={(val) => setInput("hasTimeService", val)}
          />
          {inputs.hasTimeService && (
            <div className="ml-6">
              <SelectControl
                label="Percentual Adicional Tempo de Serviço"
                value={`${inputs.timeServicePercent}%`}
                onValueChange={(val) => setInput("timeServicePercent", parseInt(val.replace("%", "")))}
                options={OPCOES_TEMPO_SERVICO}
                placeholder="Selecione o percentual"
              />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <CustomSwitch
            id="permanencia"
            label="Recebe Adicional Permanência?"
            checked={inputs.hasPermanence}
            onCheckedChange={(val) => setInput("hasPermanence", val)}
          />
          {inputs.hasPermanence && (
            <div className="ml-6">
              <SelectControl
                label="Percentual Adicional Permanência"
                value={`${inputs.permanencePercent}%`}
                onValueChange={(val) => setInput("permanencePercent", parseInt(val.replace("%", "")))}
                options={OPCOES_PERMANENCIA}
                placeholder="Selecione o percentual"
              />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <CustomSwitch
            id="comp-organica"
            label="Recebe Adicional de Compensação Orgânica?"
            checked={inputs.hasOrganicComp}
            onCheckedChange={(val) => setInput("hasOrganicComp", val)}
          />
          {inputs.hasOrganicComp && (
            <div className="ml-6 space-y-6">
              <RadioGroupControl
                label="Tipo de Compensação Orgânica"
                options={OPCOES_TIPO_COMP_ORGANICA}
                value={inputs.organicCompType}
                onValueChange={(val) => setInput("organicCompType", val)}
                disabled={isVeterano}
              />
              {inputs.organicCompType === "integral" && !isVeterano && (
                <SelectControl
                  label="Tipo de Atividade (Integral)"
                  value={OPCOES_COMP_ORGANICA.find(o => o.percent === inputs.organicCompPercent)?.name || OPCOES_COMP_ORGANICA[0].name}
                  onValueChange={(val) => {
                    const opt = OPCOES_COMP_ORGANICA.find(o => o.name === val);
                    if (opt) setInput("organicCompPercent", opt.percent);
                  }}
                  options={OPCOES_COMP_ORGANICA}
                  placeholder="Selecione o tipo"
                />
              )}
              {inputs.organicCompType === "quota" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SelectControl
                    label="P/G da Cota Homologada"
                    value={inputs.quotaPgSelection}
                    onValueChange={(val) => setInput("quotaPgSelection", val)}
                    options={pgs.map(name => ({ name }))}
                    placeholder="Selecione o P/G"
                  />
                  <SelectControl
                    label="Número de Cotas"
                    value={`${inputs.quotaPercent}%`}
                    onValueChange={(val) => setInput("quotaPercent", parseInt(val.replace("%", "")))}
                    options={OPCOES_COTAS}
                    placeholder="Selecione as cotas"
                  />
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="space-y-6">
          <CustomSwitch
            id="local-esp"
            label="Recebe Gratificação de Localidade Especial?"
            checked={inputs.hasLocalEsp}
            onCheckedChange={(val) => setInput("hasLocalEsp", val)}
            disabled={isVeterano}
          />
          {inputs.hasLocalEsp && !isVeterano && (
            <div className="ml-6">
              <SelectControl
                label="Tipo de Localidade Especial"
                value={OPCOES_LOCAL_ESPECIAL.find(o => o.percent === inputs.localEspPercent)?.name || OPCOES_LOCAL_ESPECIAL[0].name}
                onValueChange={(val) => {
                  const opt = OPCOES_LOCAL_ESPECIAL.find(o => o.name === val);
                  if (opt) setInput("localEspPercent", opt.percent);
                }}
                options={OPCOES_LOCAL_ESPECIAL}
                placeholder="Selecione o tipo"
              />
            </div>
          )}
        </div>

        <CustomSwitch
          id="rep-10"
          label="Recebe Gratificação de Representação 10% (Função de Comando)?"
          checked={inputs.hasRepresentation}
          onCheckedChange={(val) => setInput("hasRepresentation", val)}
          disabled={isVeterano}
        />
      </CardContent>
    </Card>
  );
};

export default CardAdicionais;