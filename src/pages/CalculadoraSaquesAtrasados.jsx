import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { ArrowLeft, Plus, X, FileText } from 'lucide-react';
import { useCalculadoraSaques } from '@/features/calculadora-saques/useCalculadoraSaques';
import { toast } from 'sonner';

const initialDireitos = [
  { id: crypto.randomUUID(), description: "SOLDO", codTabPag: "C21", value: 0 },
  { id: crypto.randomUUID(), description: "ADIC TP SV ou ACDM", codTabPag: "CL1", value: 0 },
  { id: crypto.randomUUID(), description: "ADIC HABILITAÇÃO", codTabPag: "C26", value: 0 },
];

const formatBRL = (value) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value || 0);

const CalculadoraSaquesAtrasados = () => {
  const navigate = useNavigate();
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [direitos, setDireitos] = useState(initialDireitos);
  const [resultados, setResultados] = useState(null);
  
  const { processedItems, error } = useCalculadoraSaques(dataInicio, dataFim, direitos);

  const handleUpdateDireito = (id, field, value) => {
    setDireitos(direitos.map(d => d.id === id ? { ...d, [field]: value } : d));
  };

  const handleAddDireito = () => {
    setDireitos([...direitos, { id: crypto.randomUUID(), description: "", codTabPag: "", value: 0 }]);
  };

  const handleRemoveDireito = (id) => {
    setDireitos(direitos.filter(d => d.id !== id));
  };

  const handleCalcular = () => {
    if (error) {
      toast.error(error);
      setResultados(null);
    } else {
      setResultados({ processedItems });
    }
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

      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">CALCULADORA DE SAQUES ATRASADOS</h1>
      </div>

      <Card className="shadow-lg">
        <CardContent className="p-6">
          <section className="mb-8">
            <h2 className="text-center font-semibold text-gray-600 mb-4 text-lg">Período a ser calculado</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Data de Início</label>
                <Input type="date" value={dataInicio} onChange={e => setDataInicio(e.target.value)} className="text-center" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Data Final</label>
                <Input type="date" value={dataFim} onChange={e => setDataFim(e.target.value)} className="text-center" />
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-center font-semibold text-gray-600 mb-4 text-lg">Direitos remuneratórios e valores de referência</h2>
            <div className="space-y-3">
              {direitos.map((d, i) => (
                <div key={d.id} className="grid grid-cols-12 gap-2 items-center">
                  <div className="col-span-5">
                    <Input type="text" placeholder="Exemplo: Soldo" value={d.description} onChange={e => handleUpdateDireito(d.id, 'description', e.target.value)} className="text-center text-sm" />
                  </div>
                  <div className="col-span-3">
                    <Input type="text" placeholder="Exemplo: C21" value={d.codTabPag} onChange={e => handleUpdateDireito(d.id, 'codTabPag', e.target.value)} className="text-center text-sm" />
                  </div>
                  <div className="col-span-3">
                    <CurrencyInput value={d.value} onValueChange={val => handleUpdateDireito(d.id, 'value', val)} className="text-center text-sm" />
                  </div>
                  <div className="col-span-1">
                    <Button variant="destructive" size="icon" onClick={() => handleRemoveDireito(d.id)} className="h-8 w-8">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button onClick={handleAddDireito} variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                Adicionar Novo Código
              </Button>
            </div>
          </section>
          
          <div className="text-center mb-8">
            <Button onClick={handleCalcular} size="lg" className="px-12">
              Calcular
            </Button>
          </div>

          {resultados && resultados.processedItems && (
            <section className="mt-8">
              <h2 className="text-center font-bold mb-6 text-xl text-gray-800">Resultados</h2>
              <div className="overflow-x-auto mb-6">
                <div className="grid grid-cols-4 gap-2 text-center font-semibold text-sm text-gray-600 border-b border-gray-300 pb-2 mb-2 min-w-full">
                  <span>Descrição</span>
                  <span>Mês/Ano</span>
                  <span>Dias calculados</span>
                  <span>Valor</span>
                </div>
                <div className="space-y-1 text-sm">
                  {resultados.processedItems.map(item =>
                    item.monthlyDetails.map((detail, index) => (
                      <div key={`${item.id}-${index}`} className="grid grid-cols-4 gap-2 text-center hover:bg-gray-50 py-2 items-center rounded">
                        <span className="text-gray-700">{detail.description}</span>
                        <span className="text-gray-700">{detail.nomeMes}/{detail.ano}</span>
                        <span className="text-gray-700">{detail.diasCalculados.toFixed(0)} dias</span>
                        <span className="text-green-600 font-medium">{formatBRL(detail.valorMes)}</span>
                      </div>
                    ))
                  )}
                  {resultados.processedItems.every(item => item.monthlyDetails.length === 0) && (
                     <div className="text-center text-gray-500 py-6 text-sm">
                       Nenhum detalhamento mensal para exibir. Verifique os valores de referência.
                     </div>
                  )}
                </div>
              </div>
              <Card className="bg-gray-50">
                <CardHeader>
                  <CardTitle className="text-center text-lg">Valor acumulado a ser sacado</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {resultados.processedItems.map(item => (
                      (item.shortLabel && item.shortLabel.trim() !== "") || item.totalAccumulated !== 0 ? (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="font-medium text-gray-700">{item.shortLabel}</span>
                          <span className="font-bold text-green-700">{formatBRL(item.totalAccumulated)}</span>
                        </div>
                      ) : null
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          )}
          
          <footer className="text-center mt-10 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Calculadora de Valores. Ferramenta para simulação.</p>
          </footer>
        </CardContent>
      </Card>
    </div>
  );
};

export default CalculadoraSaquesAtrasados;