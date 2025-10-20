import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Calculator, TrendingUp, TrendingDown, Info, TriangleAlert } from "lucide-react";

const formatCurrency = (value) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value || 0);
};

const ResultRow = ({ label, value }) => (
  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
    <span className="font-medium text-gray-700">{label}</span>
    <span className="font-bold text-green-700">{formatCurrency(value)}</span>
  </div>
);

const DescontoRow = ({ label, value }) => (
  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
    <span className="font-medium text-gray-700">{label}</span>
    <span className="font-bold text-red-700">-{formatCurrency(value)}</span>
  </div>
);

// CORREÇÃO AQUI: Era ({ label, value })_> (
const InfoRow = ({ label, value }) => (
  <div className="bg-gray-50 p-4 rounded-lg">
    <span className="font-semibold text-gray-800">{label}</span>
    <br />
    <span className="text-gray-700">{formatCurrency(value)}</span>
  </div>
);

const ResultadoSimulador = ({ results, inputs }) => {
  if (results.error) {
    return (
      <Card className="bg-red-50/70 backdrop-blur-sm shadow-xl border-red-200 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <TriangleAlert className="h-5 w-5" />
            Erro nos Cálculos
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-red-700 font-medium">{results.error}</p>
        </CardContent>
      </Card>
    );
  }

  const vencimentos = [
    { label: "Soldo", value: results.soldo },
    { label: inputs.usaTempoServico ? `Ad. Tempo de Serviço: ${results.percAdDispFinal}%` : `Ad. Disponibilidade: ${results.percAdDispFinal}%`, value: results.valAdDispFinal },
    { label: `Ad. Militar: ${results.percAdMilitar}%`, value: results.valAdMilitar },
    { label: `Ad. Habilitação: ${results.percAdHabilitacao}%`, value: results.valAdHabilitacao },
    { label: `Ad. Permanência: ${results.percAdPermanencia}%`, value: results.valAdPermanencia },
    { label: `Ad. Comp. Orgânica: ${results.percAdCompOrganica}%`, value: results.valAdCompOrganica },
    { label: `Grat. Localidade Especial: ${results.percGratLocalEsp}%`, value: results.valGratLocalEsp },
    { label: "Grat. Representação (10%)", value: results.valGratRep10 },
    { label: "Grat. Representação (2%)", value: results.valGratRep2 },
    { label: "Auxílio-Transporte", value: results.valAuxTransporte },
    { label: "Adicional PTTC (30%)", value: results.valAdPTTC },
    { label: "Auxílio Invalidez", value: results.valAuxInvalidez },
    { label: `Salário-Família (${inputs.numberOfDependents}xR$0,16)`, value: results.valSalFamilia },
    { label: `Assistência Pré-Escolar (${inputs.numDependentesPreEscolar} dep.)`, value: results.valAssisPreEscolar },
  ].filter(item => item.value > 0);

  const descontos = [
    { label: "Pensão Militar (10.5%)", value: results.descPensaoMilitar },
    { label: "Pensão Militar (1.5%)", value: results.descPensaoMilitar1_5 },
    { label: "FUSEx (3%)", value: results.descFusex },
    { label: `FUSEx Dep (${results.percFusexDepUsado}%)`, value: results.descFusexDep },
  ];
  
  if (inputs.hasPensaoJudicial) {
    inputs.pensaoJudicialValues.slice(0, inputs.numPensoesJudiciais).forEach((val, i) => {
      if (val > 0) {
        descontos.push({ label: `Pensão Judicial nº ${i + 1}`, value: val });
      }
    });
  }

  descontos.push({ label: "IMPOSTO DE RENDA", value: results.impostoDevido, isIR: true });

  const totalVencimentos = vencimentos.reduce((acc, item) => acc + item.value, 0);
  const totalDescontos = descontos.reduce((acc, item) => acc + item.value, 0);
  const valorLiquido = totalVencimentos - totalDescontos;

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 backdrop-blur-sm shadow-xl border-green-200 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Resultado Final
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white/60 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Total Vencimentos</span>
              </div>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(totalVencimentos)}</p>
            </div>
            <div className="text-center p-4 bg-white/60 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                <span className="text-sm font-medium text-gray-600">Total Descontos</span>
              </div>
              <p className="text-2xl font-bold text-red-700">{formatCurrency(totalDescontos)}</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl border-2 border-blue-300">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Valor Líquido</span>
              </div>
              <p className="text-3xl font-bold text-blue-700">{formatCurrency(valorLiquido)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Vencimentos
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vencimentos.map(item => <ResultRow key={item.label} label={item.label} value={item.value} />)}
          </div>
          {results.msgAvisoDisp && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
              <TriangleAlert className="h-5 w-5 text-yellow-600 mt-0.5" />
              <p className="text-yellow-800 text-sm">{results.msgAvisoDisp}</p>
            </div>
          )}
          {results.msgCota && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-600 mt-0.5" />
              <p className="text-blue-800 text-sm">{results.msgCota}</p>
            </div>
          )}
          {inputs.hasTimeService && !results.usaTempoServico && results.valAdTempoServico > 0 && (
             <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
               <p className="text-gray-700 text-sm">
                 <strong>Ad. Tempo de Serviço (Não aplicado):</strong> {results.percAdTempoServico}% ({formatCurrency(results.valAdTempoServico)})
               </p>
             </div>
          )}
        </CardContent>
      </Card>
      
      <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <TrendingDown className="h-5 w-5" />
            Descontos
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {descontos.filter(d => d.value > 0).map(item => (
              item.isIR ? (
                <div key={item.label} className="flex justify-between items-center p-3 bg-red-100 rounded-lg border-2 border-red-300">
                  <span className="font-bold text-gray-800">{item.label}</span>
                  <span className="font-bold text-red-800 text-lg">-{formatCurrency(item.value)}</span>
                </div>
              ) : (
                <DescontoRow key={item.label} label={item.label} value={item.value} />
              )
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/70 backdrop-blur-sm shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-gray-600 to-gray-700 text-white">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Info className="h-5 w-5" />
            Bases de Cálculo e Informações
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <InfoRow label="Vencimentos Tributáveis:" value={results.rendTributaveis} />
            <InfoRow label="Base Cálculo (Pensão/FUSEx):" value={results.baseCalcPensaoFusex} />
            {inputs.hasAssistenciaPreEscolar && inputs.numDependentesPreEscolar > 0 && (
              <InfoRow label="Base Cálculo Assistência Pré-Escolar:" value={results.baseCalcPreEscolar} />
            )}
            <InfoRow label="Previdência (dedução IR):" value={results.deducaoPrevidenciaIR} />
            {inputs.hasPensaoJudicial && results.somaPensoesJudiciaisIR > 0 && (
              <InfoRow label="Pensão Judicial (Soma para dedução IR):" value={results.somaPensoesJudiciaisIR} />
            )}
            <div className="bg-blue-50 p-4 rounded-lg col-span-1 md:col-span-2">
              <span className="font-semibold text-blue-800">P/G de Cálculo:</span>
              <br />
              {inputs.categorySelection === "Militar Veterano" && inputs.receivesPgAboveSalary ? (
                <div className="text-blue-700 space-y-1">
                  <div>• P/G para Soldo e maioria dos adicionais: {results.pgCalcBase}</div>
                  <div>• P/G para percentual do Ad. Disponibilidade: {results.pgCalcAdDisp}</div>
                </div>
              ) : (
                <span className="text-blue-700">Todos os cálculos baseados no P/G Principal: {inputs.pgSelection}</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultadoSimulador;