import { useMemo } from 'react';
import { tabelaSoldos } from './data/soldos';
import {
  OPCOES_HABILITACAO,
  COTA_PRE_ESCOLAR_TETO,
  COTA_PRE_ESCOLAR_VALOR,
  DEDUCAO_IR_65_MAIS,
  DEDUCAO_IR_DEPENDENTE,
  VALOR_SALARIO_FAMILIA,
  VALOR_MIN_AUX_INVALIDES,
  TABELA_IRPF,
  TABELA_DESC_PRE_ESCOLAR,
} from './data/constantes';

// Helper para arredondar para 2 casas decimais
const round = (value) => Math.floor(value * 100) / 100;

export const useCalculadoraMilitar = (inputs) => {
  return useMemo(() => {
    try {
      const {
        categorySelection,
        pgSelection,
        periodSelection,
        receivesPgAboveSalary,
        pgRealSelection,
        pgAboveSelection,
        isPTTC,
        hasAuxilioInvalidez,
        isOver65,
        isIsentoIR,
        habilitationSelection,
        hasTimeService,
        timeServicePercent,
        hasPermanence,
        permanencePercent,
        hasOrganicComp,
        organicCompType,
        organicCompPercent,
        quotaPgSelection,
        quotaPercent,
        hasLocalEsp,
        localEspPercent,
        hasRepresentation,
        hasDependents,
        numberOfDependents,
        contribuiFusex,
        contribuiPensaoMilitar1_5,
        contribuiFusexDep,
        fusexDepPercent,
        hasAssistenciaPreEscolar,
        numDependentesPreEscolar,
        hasGratRep2Percent,
        gratRep2PercentValue,
        hasAuxilioTransporte,
        auxilioTransporteValue,
        hasPensaoJudicial,
        numPensoesJudiciais,
        pensaoJudicialValues,
      } = inputs;

      // --- 1. DEFINIR P/G E SOLDO BASE ---
      let pgCalcBase = pgSelection;
      let pgCalcAdDisp = pgSelection;

      if (categorySelection === "Militar Veterano" && receivesPgAboveSalary) {
        pgCalcBase = pgAboveSelection;
        pgCalcAdDisp = pgRealSelection;
      }

      const pgBaseData = tabelaSoldos.find(p => p["P/G (Posto/Graduação)"] === pgCalcBase);
      const pgDispData = tabelaSoldos.find(p => p["P/G (Posto/Graduação)"] === pgCalcAdDisp);

      if (!pgBaseData || !pgDispData) {
        return { error: "Erro: P/G não encontrado na tabela de soldos." };
      }

      const soldoKey = periodSelection === "anterior" ? "Soldo anterior (Até 31 MAR 25)"
        : periodSelection === "atual" ? "Soldo Atual (1º ABR 25 a 31 DEZ 25)"
        : "Soldo 2026 (A partir de 1º JAN 26)";

      const soldo = round(pgBaseData[soldoKey]);

      // --- 2. CALCULAR VENCIMENTOS ---
      const percAdMilitar = pgBaseData["Adicional Militar (% do soldo)"];
      const valAdMilitar = round(soldo * (percAdMilitar / 100));

      const habInfo = OPCOES_HABILITACAO.find(h => h.name === habilitationSelection);
      const percAdHabilitacao = habInfo ? habInfo.percent : 0;
      const valAdHabilitacao = round(soldo * (percAdHabilitacao / 100));

      const percAdPermanencia = hasPermanence ? permanencePercent : 0;
      const valAdPermanencia = round(soldo * (percAdPermanencia / 100));

      // Ad. Disponibilidade vs Ad. Tempo de Serviço
      const percAdDisp = pgDispData["Adicional Disponibilidade (% do soldo)"];
      const soldoAdDisp = (categorySelection === "Militar Veterano" && receivesPgAboveSalary)
        ? round(pgDispData[soldoKey])
        : soldo;
        
      const valAdDisp = round(soldoAdDisp * (percAdDisp / 100));

      const percAdTempoServico = hasTimeService ? timeServicePercent : 0;
      const valAdTempoServico = round(soldo * (percAdTempoServico / 100));

      let valAdDispFinal = 0;
      let percAdDispFinal = 0;
      let usaTempoServico = false;
      let msgAvisoDisp = "";

      if (hasTimeService) {
        if (valAdTempoServico > valAdDisp) {
          valAdDispFinal = valAdTempoServico;
          percAdDispFinal = percAdTempoServico;
          usaTempoServico = true;
        } else {
          valAdDispFinal = valAdDisp;
          percAdDispFinal = percAdDisp;
          if (valAdTempoServico > 0) {
            msgAvisoDisp = "O Ad. Disponibilidade é mais vantajoso que o Ad. Tempo de Serviço";
          }
        }
      } else {
        valAdDispFinal = valAdDisp;
        percAdDispFinal = percAdDisp;
      }
      
      // Ad. Comp. Orgânica
      let valAdCompOrganica = 0;
      let percAdCompOrganica = 0;
      let msgCota = "";

      if (hasOrganicComp) {
        if (organicCompType === "integral") {
          percAdCompOrganica = organicCompPercent;
          valAdCompOrganica = round(soldo * (percAdCompOrganica / 100));
        } else {
          const quotaPgData = tabelaSoldos.find(p => p["P/G (Posto/Graduação)"] === quotaPgSelection);
          if (quotaPgData) {
            const soldoQuota = quotaPgData[soldoKey];
            percAdCompOrganica = quotaPercent;
            valAdCompOrganica = round(soldoQuota * (percAdCompOrganica / 100));
            msgCota = `${percAdCompOrganica}% Cotas Homologadas do Soldo de ${quotaPgSelection}`;
          }
        }
      }
      
      const percGratLocalEsp = (categorySelection === "Militar da Ativa" && hasLocalEsp) ? localEspPercent : 0;
      const valGratLocalEsp = round(soldo * (percGratLocalEsp / 100));
      
      const percGratRep10 = (categorySelection === "Militar da Ativa" && hasRepresentation) ? 10 : 0;
      const valGratRep10 = round(soldo * (percGratRep10 / 100));
      
      // PTTC (Veterano)
      let valAdPTTC = 0;
      if (categorySelection === "Militar Veterano" && isPTTC) {
        const basePTTC = soldo + valAdDispFinal + valAdHabilitacao + valAdPermanencia + valAdCompOrganica;
        valAdPTTC = round(basePTTC * 0.30);
      }
      
      // Outros (Ativa)
      const valGratRep2 = (categorySelection === "Militar da Ativa" && hasGratRep2Percent) ? gratRep2PercentValue : 0;
      const valAuxTransporte = (categorySelection === "Militar da Ativa" && hasAuxilioTransporte) ? auxilioTransporteValue : 0;

      // Aux. Invalidez (Veterano)
      let valAuxInvalidez = 0;
      if (categorySelection === "Militar Veterano" && hasAuxilioInvalidez) {
        const valorCalculado = soldo * 0.25;
        valAuxInvalidez = round(Math.max(valorCalculado, VALOR_MIN_AUX_INVALIDES));
      }

      // Salário Família
      const valSalFamilia = hasDependents ? round(numberOfDependents * VALOR_SALARIO_FAMILIA) : 0;

      // Pré-Escolar
      let valAssisPreEscolar = 0;
      let baseCalcPreEscolar = 0;
      if (hasAssistenciaPreEscolar && numDependentesPreEscolar > 0) {
        baseCalcPreEscolar = round(soldo + valAdDispFinal + valAdHabilitacao + valAdPermanencia + valAdCompOrganica + (isPTTC ? valAdPTTC : 0));
        if (baseCalcPreEscolar > 0 && COTA_PRE_ESCOLAR_TETO > 0) {
          const relacao = baseCalcPreEscolar / COTA_PRE_ESCOLAR_TETO;
          let desconto = 121.22; // Valor máximo
          for (const faixa of TABELA_DESC_PRE_ESCOLAR) {
            if (relacao <= faixa.faixaAte) {
              desconto = faixa.desconto;
              break;
            }
          }
          const cotaLiquida = COTA_PRE_ESCOLAR_VALOR - desconto;
          valAssisPreEscolar = round(Math.max(0, cotaLiquida * numDependentesPreEscolar));
        }
      }

      // --- 3. CALCULAR DESCONTOS ---
      const baseCalcPensaoFusex = round(soldo + valAdDispFinal + valAdHabilitacao + valAdPermanencia + valAdCompOrganica);
      
      const descPensaoMilitar = round(baseCalcPensaoFusex * 0.105);
      const descPensaoMilitar1_5 = contribuiPensaoMilitar1_5 ? round(baseCalcPensaoFusex * 0.015) : 0;
      const descFusex = contribuiFusex ? round(baseCalcPensaoFusex * 0.03) : 0;
      const descFusexDep = contribuiFusexDep ? round(baseCalcPensaoFusex * (fusexDepPercent / 100)) : 0;

      const somaPensoesJudiciais = hasPensaoJudicial 
        ? round(pensaoJudicialValues.slice(0, numPensoesJudiciais).reduce((acc, val) => acc + val, 0))
        : 0;

      // --- 4. CALCULAR IMPOSTO DE RENDA (IR) ---
      const rendTributaveis = round(
        soldo + valAdDispFinal + valAdMilitar + valAdHabilitacao + valAdPermanencia + valAdCompOrganica + 
        valGratLocalEsp + valGratRep10 + valGratRep2 + valAdPTTC
      );
      
      const deducaoPrevidenciaIR = round(descPensaoMilitar + descPensaoMilitar1_5 + descFusex + descFusexDep);
      
      let deducoesIR = deducaoPrevidenciaIR + somaPensoesJudiciais;
      if (categorySelection === "Militar Veterano" && isOver65) {
        deducoesIR += DEDUCAO_IR_65_MAIS;
      }
      if (hasDependents) {
        deducoesIR += numberOfDependents * DEDUCAO_IR_DEPENDENTE;
      }
      
      const baseCalcIR = round(Math.max(0, rendTributaveis - deducoesIR));

      let impostoDevido = 0;
      if (!isIsentoIR) {
        for (const faixa of TABELA_IRPF) {
          if (baseCalcIR <= faixa.limite) {
            impostoDevido = round(baseCalcIR * (faixa.aliquota / 100) - faixa.parcelaDeduzir);
            break;
          }
        }
      }
      impostoDevido = Math.max(0, impostoDevido);

      return {
        // Vencimentos
        soldo,
        valAdMilitar,
        percAdMilitar,
        valAdHabilitacao,
        percAdHabilitacao,
        valAdPermanencia,
        percAdPermanencia,
        valAdDispFinal,
        percAdDispFinal,
        valAdTempoServico,
        percAdTempoServico,
        usaTempoServico,
        msgAvisoDisp,
        valAdCompOrganica,
        percAdCompOrganica,
        msgCota,
        valGratLocalEsp,
        percGratLocalEsp,
        valGratRep10,
        percGratRep10,
        valGratRep2,
        valAuxTransporte,
        valAdPTTC,
        valAuxInvalidez,
        valSalFamilia,
        valAssisPreEscolar,
        
        // Descontos
        descPensaoMilitar,
        descPensaoMilitar1_5,
        descFusex,
        descFusexDep,
        percFusexDepUsado: fusexDepPercent,
        somaPensoesJudiciaisIR: somaPensoesJudiciais,
        impostoDevido,

        // Bases
        baseCalcPensaoFusex,
        baseCalcPreEscolar,
        rendTributaveis,
        deducaoPrevidenciaIR,
        baseCalcIR,
        
        // P/G info
        pgCalcBase,
        pgCalcAdDisp,
        soldoAdDisp,
      };

    } catch (error) {
      console.error("Erro no cálculo:", error);
      return { error: "Ocorreu um erro ao processar os cálculos." };
    }
  }, [inputs]);
};