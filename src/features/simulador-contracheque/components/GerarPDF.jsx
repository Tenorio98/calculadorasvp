import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/Button";
import { FileText } from "lucide-react";

const formatCurrency = (value) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value || 0);
};

const GerarPDF = ({ results, inputs }) => {
  const handleGerarPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let y = 25;

    // Cabeçalho
    doc.setFillColor(41, 98, 255); // Azul
    doc.rect(0, 0, pageWidth, 35, "F");
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.text("SIMULADOR DE CONTRACHEQUE", pageWidth / 2, 20, { align: "center" });
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Demonstrativo de Vencimentos", pageWidth / 2, 30, { align: "center" });

    // Dados Básicos
    y = 50;
    doc.setTextColor(0, 0, 0);
    doc.setFillColor(248, 250, 252); // Cinza claro
    doc.rect(margin, y, contentWidth, 25, "F");
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("DADOS BÁSICOS", margin + 5, y + 8);
    y += 15;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    
    const midX = pageWidth / 2 + 10;
    doc.text(`Categoria: ${inputs.categorySelection}`, margin + 5, y);
    doc.text(`Período do Soldo: ${inputs.periodSelection}`, midX, y);
    y += 6;
    doc.text(`Posto/Graduação: ${inputs.pgSelection}`, margin + 5, y);
    y += 15;

    // Vencimentos e Descontos
    const vencimentos = [
      { label: "Soldo", value: results.soldo },
      { label: inputs.usaTempoServico ? `Ad. Tempo de Serviço (${results.percAdDispFinal}%)` : `Ad. Disponibilidade (${results.percAdDispFinal}%)`, value: results.valAdDispFinal },
      { label: `Ad. Militar (${results.percAdMilitar}%)`, value: results.valAdMilitar },
      { label: `Ad. Habilitação (${results.percAdHabilitacao}%)`, value: results.valAdHabilitacao },
      { label: `Ad. Permanência (${results.percAdPermanencia}%)`, value: results.valAdPermanencia },
      { label: `Ad. Comp. Orgânica (${results.percAdCompOrganica}%)`, value: results.valAdCompOrganica },
      { label: `Grat. Localidade Especial (${results.percGratLocalEsp}%)`, value: results.valGratLocalEsp },
      { label: "Grat. Representação (10%)", value: results.valGratRep10 },
      { label: "Grat. Representação (2%)", value: results.valGratRep2 },
      { label: "Auxílio-Transporte", value: results.valAuxTransporte },
      { label: "Adicional PTTC (30%)", value: results.valAdPTTC },
      { label: "Auxílio Invalidez", value: results.valAuxInvalidez },
      { label: `Salário-Família (${inputs.numberOfDependents})`, value: results.valSalFamilia },
      { label: `Assistência Pré-Escolar (${inputs.numDependentesPreEscolar})`, value: results.valAssisPreEscolar },
    ].filter(item => item.value > 0);

    const descontos = [
      { label: "Pensão Militar (10.5%)", value: results.descPensaoMilitar },
      { label: "Pensão Militar (1.5%)", value: results.descPensaoMilitar1_5 },
      { label: "FUSEx (3%)", value: results.descFusex },
      { label: `FUSEx Dep (${results.percFusexDepUsado}%)`, value: results.descFusexDep },
    ];
    if (inputs.hasPensaoJudicial) {
      inputs.pensaoJudicialValues.slice(0, inputs.numPensoesJudiciais).forEach((val, i) => {
        if (val > 0) descontos.push({ label: `Pensão Judicial nº ${i + 1}`, value: val });
      });
    }
    descontos.push({ label: "Imposto de Renda", value: results.impostoDevido });

    const totalVencimentos = vencimentos.reduce((acc, item) => acc + item.value, 0);
    const totalDescontos = descontos.reduce((acc, item) => acc + item.value, 0);
    const valorLiquido = totalVencimentos - totalDescontos;

    // Função para desenhar seção
    const drawSection = (title, items, isVencimento) => {
      if (y + 20 > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = 20;
      }
      doc.setFillColor(isVencimento ? 34 : 239, isVencimento ? 197 : 68, isVencimento ? 94 : 68); // Verde ou Vermelho
      doc.rect(margin, y, contentWidth, 12, "F");
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 255, 255);
      doc.text(title, margin + 5, y + 8);
      y += 12;
      doc.setTextColor(0, 0, 0);

      items.forEach((item, index) => {
        if (item.value > 0) {
          if (index % 2 === 0) {
            doc.setFillColor(250, 250, 250);
            doc.rect(margin, y, contentWidth, 8, "F");
          }
          doc.setFontSize(10);
          doc.setFont("helvetica", "normal");
          doc.text(item.label, margin + 5, y + 5);
          doc.text(formatCurrency(item.value), pageWidth - margin - 5, y + 5, { align: "right" });
          y += 8;
        }
      });
    };

    drawSection("VENCIMENTOS", vencimentos, true);
    y += 5;
    doc.setFillColor(220, 252, 231); // Verde claro
    doc.rect(margin, y, contentWidth, 10, "F");
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("TOTAL VENCIMENTOS", margin + 5, y + 6);
    doc.text(formatCurrency(totalVencimentos), pageWidth - margin - 5, y + 6, { align: "right" });
    y += 20;

    drawSection("DESCONTOS", descontos, false);
    y += 5;
    doc.setFillColor(254, 226, 226); // Vermelho claro
    doc.rect(margin, y, contentWidth, 10, "F");
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("TOTAL DESCONTOS", margin + 5, y + 6);
    doc.text(formatCurrency(totalDescontos), pageWidth - margin - 5, y + 6, { align: "right" });
    y += 20;

    // Líquido
    doc.setFillColor(59, 130, 246); // Azul
    doc.rect(margin, y, contentWidth, 15, "F");
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.text("VALOR LÍQUIDO", margin + 5, y + 10);
    doc.text(formatCurrency(valorLiquido), pageWidth - margin - 5, y + 10, { align: "right" });
    y += 25;

    // Rodapé do PDF
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("Desenvolvedor do Aplicativo Web:", pageWidth / 2, pageHeight - 25, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.text("JADYR TENÓRIO MOTTA - S Ten", pageWidth / 2, pageHeight - 20, { align: "center" });
    doc.text("59º BI Mtz", pageWidth / 2, pageHeight - 15, { align: "center" });

    doc.save("demonstrativo-vencimentos.pdf");
  };

  return (
    <div className="flex justify-center mt-6">
      <Button
        onClick={handleGerarPDF}
        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold shadow-lg"
        size="lg"
      >
        <FileText className="h-5 w-5 mr-2" />
        Gerar PDF
      </Button>
    </div>
  );
};

export default GerarPDF;