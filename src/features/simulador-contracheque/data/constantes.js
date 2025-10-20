// Opções para os Selects
export const OPCOES_CATEGORIA = ["Militar da Ativa", "Militar Veterano"];

export const OPCOES_PERIODO = [
  { label: "Soldo Anterior (Até 31 MAR 25)", value: "anterior" },
  { label: "Soldo Atual (1º ABR a 31 DEZ 25)", value: "atual" },
  { label: "Soldo 2026 (a partir de 1º JAN 26)", value: "2026" },
];

export const OPCOES_HABILITACAO = [
  { name: "Altos Estudos I (73%)", percent: 73 },
  { name: "Altos Estudos II (68%)", percent: 68 },
  { name: "Aperfeiçoamento (45%)", percent: 45 },
  { name: "Especialização (27%)", percent: 27 },
  { name: "Formação (12%)", percent: 12 },
  { name: "Sem curso (0%)", percent: 0 },
];

export const OPCOES_PERMANENCIA = [
  { name: "5%", percent: 5 },
  { name: "10%", percent: 10 },
  { name: "15%", percent: 15 },
  { name: "20%", percent: 20 },
  { name: "25%", percent: 25 },
];

export const OPCOES_COMP_ORGANICA = [
  { name: "10% (RAIO-X/TO/OMA/FOIM/MG/CTA)", percent: 10 },
  // CORREÇÃO AQUI: Era { name:Am: "20% (PQDT)"...
  { name: "20% (PQDT)", percent: 20 },
];

export const OPCOES_LOCAL_ESPECIAL = [
  { name: "Categoria A (20%)", percent: 20 },
  { name: "Categoria B (10%)", percent: 10 },
];

export const OPCOES_TEMPO_SERVICO = Array.from({ length: 45 }, (_, i) => ({
  name: `${i + 1}%`,
  percent: i + 1,
}));

export const OPCOES_COTAS = Array.from({ length: 20 }, (_, i) => ({
  name: `${i + 1}%`,
  percent: i + 1,
}));

export const OPCOES_FUSEX_DEP = [
  { label: "0,4%", value: 0.4 },
  { label: "0,5%", value: 0.5 },
];

export const OPCOES_TIPO_COMP_ORGANICA = [
  { label: "Integral em Atividade", value: "integral" },
  { label: "Cotas Homologadas", value: "quota" },
];

// Constantes de Cálculo
export const COTA_PRE_ESCOLAR_TETO = 1844.00;
export const COTA_PRE_ESCOLAR_VALOR = 484.90;
export const DEDUCAO_IR_65_MAIS = 1903.98;
export const DEDUCAO_IR_DEPENDENTE = 189.59;
export const VALOR_SALARIO_FAMILIA = 0.16;
export const VALOR_MIN_AUX_INVALIDES = 1520.00;

export const TABELA_IRPF = [
  { limite: 2428.80, aliquota: 0, parcelaDeduzir: 0 },
  { limite: 2826.65, aliquota: 7.5, parcelaDeduzir: 182.16 },
  { limite: 3751.05, aliquota: 15, parcelaDeduzir: 394.16 },
  { limite: 4664.68, aliquota: 22.5, parcelaDeduzir: 675.49 },
  { limite: Infinity, aliquota: 27.5, parcelaDeduzir: 908.73 },
];

export const TABELA_DESC_PRE_ESCOLAR = [
  { faixaAte: 5, desconto: 24.24 },
  { faixaAte: 10, desconto: 48.49 },
  { faixaAte: 15, desconto: 72.73 },
  { faixaAte: 20, desconto: 96.98 },
  { faixaAte: Infinity, desconto: 121.22 },
];