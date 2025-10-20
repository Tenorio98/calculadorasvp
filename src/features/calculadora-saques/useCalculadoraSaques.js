import { useMemo } from 'react';

// Arredonda para 2 casas decimais
const round = (value) => Math.floor(value * 100) / 100;

// Converte string 'YYYY-MM-DD' para objeto Date
const parseDate = (dateStr) => {
  if (!dateStr) return null;
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // Mês é 0-indexado
  const day = parseInt(parts[2], 10);
  if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
  return new Date(year, month, day);
};

// Hook principal
export const useCalculadoraSaques = (dataInicio, dataFim, direitos) => {
  return useMemo(() => {
    const startDate = parseDate(dataInicio);
    const endDate = parseDate(dataFim);
    const mesesNomes = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

    if (!startDate || !endDate || startDate.getTime() > endDate.getTime()) {
      return { error: "Datas inválidas ou data de início posterior à data de fim." };
    }

    const processedItems = direitos.map(direito => {
      const valorReferencia = direito.value || 0;
      if (valorReferencia <= 0) {
        return { id: direito.id, shortLabel: direito.codTabPag || direito.description, monthlyDetails: [], totalAccumulated: 0 };
      }

      const valorDiario = valorReferencia / 30;
      const monthlyDetails = [];
      let totalDiasDireito = 0;
      
      let currentDate = new Date(startDate.getTime());

      while (currentDate.getFullYear() < endDate.getFullYear() || 
             (currentDate.getFullYear() === endDate.getFullYear() && currentDate.getMonth() <= endDate.getMonth())) {
        
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth();
        
        let diasCalculados = 0;
        const diasNoMes = new Date(currentYear, currentMonth + 1, 0).getDate();

        const isStartMonth = currentYear === startDate.getFullYear() && currentMonth === startDate.getMonth();
        const isEndMonth = currentYear === endDate.getFullYear() && currentMonth === endDate.getMonth();

        if (isStartMonth && isEndMonth) {
          if (startDate.getTime() === endDate.getTime()) {
            diasCalculados = 1;
          } else {
            const diaFim = endDate.getDate() === diasNoMes ? 30 : endDate.getDate();
            diasCalculados = diaFim - (startDate.getDate() - 1);
          }
        } else if (isStartMonth) {
          diasCalculados = (startDate.getDate() === 1) ? 30 : 30 - (startDate.getDate() - 1);
        } else if (isEndMonth) {
          diasCalculados = (endDate.getDate() === diasNoMes) ? 30 : endDate.getDate();
        } else {
          diasCalculados = 30;
        }

        diasCalculados = Math.max(0, diasCalculados);
        
        if (diasCalculados > 0) {
          const valorMes = round(valorDiario * diasCalculados);
          monthlyDetails.push({
            nomeMes: mesesNomes[currentMonth],
            ano: currentYear.toString().slice(-2),
            diasCalculados: diasCalculados,
            valorMes: valorMes,
            description: direito.codTabPag || direito.description
          });
          totalDiasDireito += diasCalculados;
        }

        currentDate.setMonth(currentDate.getMonth() + 1, 1); // Vai para o dia 1 do próximo mês
      }
      
      const totalAccumulated = round(monthlyDetails.reduce((acc, mes) => acc + mes.valorMes, 0));

      return {
        id: direito.id,
        shortLabel: direito.codTabPag || direito.description,
        monthlyDetails,
        totalAccumulated,
      };
    });

    return { processedItems };

  }, [dataInicio, dataFim, direitos]);
};