import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Shield } from 'lucide-react';
import { useCalculadoraMilitar } from '@/features/simulador-contracheque/useCalculadoraMilitar';
import CardDadosBasicos from '@/features/simulador-contracheque/components/CardDadosBasicos';
import CardVeterano from '@/features/simulador-contracheque/components/CardVeterano';
import CardAdicionais from '@/features/simulador-contracheque/components/CardAdicionais';
import CardDescontos from '@/features/simulador-contracheque/components/CardDescontos';
import CardAtiva from '@/features/simulador-contracheque/components/CardAtiva';
import CardPensaoJudicial from '@/features/simulador-contracheque/components/CardPensaoJudicial';
import ResultadoSimulador from '@/features/simulador-contracheque/components/ResultadoSimulador';
import GerarPDF from '@/features/simulador-contracheque/components/GerarPDF';
import { tabelaSoldos } from '@/features/simulador-contracheque/data/soldos';

const pgs = tabelaSoldos.map(p => p["P/G (Posto/Graduação)"]);

const initialState = {
  categorySelection: "Militar da Ativa",
  pgSelection: "Coronel",
  periodSelection: "atual",
  receivesPgAboveSalary: false,
  pgRealSelection: "Coronel",
  pgAboveSelection: "Coronel",
  isPTTC: false,
  hasAuxilioInvalidez: false,
  isOver65: false,
  isIsentoIR: false,
  habilitationSelection: "Sem curso (0%)",
  hasTimeService: false,
  timeServicePercent: 1,
  hasPermanence: false,
  permanencePercent: 5,
  hasOrganicComp: false,
  organicCompType: "integral",
  organicCompPercent: 20,
  quotaPgSelection: "Coronel",
  quotaPercent: 1,
  hasLocalEsp: false,
  localEspPercent: 20,
  hasRepresentation: false,
  hasDependents: false,
  numberOfDependents: 0,
  contribuiFusex: true,
  contribuiPensaoMilitar1_5: false,
  contribuiFusexDep: false,
  fusexDepPercent: 0.4,
  hasAssistenciaPreEscolar: false,
  numDependentesPreEscolar: 0,
  hasGratRep2Percent: false,
  gratRep2PercentValue: 0,
  hasAuxilioTransporte: false,
  auxilioTransporteValue: 0,
  hasPensaoJudicial: false,
  numPensoesJudiciais: 1,
  pensaoJudicialValues: [0, 0, 0, 0, 0],
};

const SimuladorContracheque = () => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState(initialState);
  const results = useCalculadoraMilitar(inputs);

  const setInput = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  // Handler especial para pensões
  const setPensaoValue = (index, value) => {
    const newValues = [...inputs.pensaoJudicialValues];
    newValues[index] = value;
    setInputs(prev => ({ ...prev, pensaoJudicialValues: newValues }));
  };

  return (
    <div className="space-y-6">
      <Button
        onClick={() => navigate("/home")}
        variant="outline"
        className="flex items-center gap-2 bg-white/80 backdrop-blur-sm hover:bg-white/90 border-gray-200 shadow-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </Button>

      <div className="text-center py-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg">
            <Shield className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-800 to-purple-800 bg-clip-text text-transparent mb-2 text-center">
          Simulador de Contracheque
        </h1>
        <p className="text-gray-600 text-lg font-medium">
          Insira os dados para calcular sua remuneração
        </p>
      </div>

      {/* Formulários */}
      <CardDadosBasicos inputs={inputs} setInput={setInput} pgs={pgs} />
      
      {inputs.categorySelection === "Militar Veterano" && (
        <CardVeterano inputs={inputs} setInput={setInput} pgs={pgs} />
      )}

      <CardAdicionais inputs={inputs} setInput={setInput} pgs={pgs} />
      <CardDescontos inputs={inputs} setInput={setInput} />

      {inputs.categorySelection === "Militar da Ativa" && (
        <CardAtiva inputs={inputs} setInput={setInput} />
      )}

      <CardPensaoJudicial 
        inputs={inputs} 
        setInput={setInput} 
        setPensaoValue={setPensaoValue} 
      />

      {/* Resultados */}
      <ResultadoSimulador results={results} inputs={inputs} />

      {/* Botão PDF */}
      {!results.error && (
        <GerarPDF results={results} inputs={inputs} />
      )}
    </div>
  );
};

export default SimuladorContracheque;