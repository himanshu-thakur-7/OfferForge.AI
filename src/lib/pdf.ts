import jsPDF from "jspdf";

interface PDFExportOptions {
  agentName: string;
  content: string;
  resumeSummary: string;
  jobDescription: string;
  timestamp: string;
}

export async function exportToPDF(options: PDFExportOptions): Promise<void> {
  const { agentName, content, resumeSummary, jobDescription, timestamp } = options;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let yPos = margin;

  // Helper: add text with word wrap and auto page break
  const addText = (
    text: string,
    fontSize: number,
    isBold: boolean = false,
    color: [number, number, number] = [17, 24, 39]
  ) => {
    doc.setFontSize(fontSize);
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      if (yPos > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        yPos = margin;
      }
      doc.text(line, margin, yPos);
      yPos += fontSize * 0.5;
    }
    yPos += 3;
  };

  // Header bar
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, pageWidth, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("OfferForge.AI", margin, 15);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Agent: ${agentName}`, margin, 24);
  doc.text(`Generated: ${timestamp}`, margin, 30);

  yPos = 45;

  // Context summary
  addText("CONTEXT SUMMARY", 12, true, [30, 58, 138]);
  yPos += 2;

  if (resumeSummary) {
    addText("Resume:", 10, true);
    addText(
      resumeSummary.substring(0, 200) + (resumeSummary.length > 200 ? "..." : ""),
      9
    );
    yPos += 3;
  }

  if (jobDescription) {
    addText("Job Description:", 10, true);
    addText(
      jobDescription.substring(0, 200) + (jobDescription.length > 200 ? "..." : ""),
      9
    );
    yPos += 3;
  }

  // Divider
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 8;

  // Main content
  addText("GENERATED OUTPUT", 12, true, [30, 58, 138]);
  yPos += 2;

  // Parse content sections
  const sections = content.split("\n");
  for (const line of sections) {
    const trimmed = line.trim();
    if (!trimmed) {
      yPos += 3;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      yPos += 4;
      addText(trimmed.replace("## ", ""), 12, true, [30, 58, 138]);
    } else if (trimmed.startsWith("### ")) {
      yPos += 2;
      addText(trimmed.replace("### ", ""), 11, true, [55, 65, 81]);
    } else if (trimmed.startsWith("# ")) {
      yPos += 5;
      addText(trimmed.replace("# ", ""), 14, true, [30, 58, 138]);
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("• ")) {
      addText(`  •  ${trimmed.substring(2)}`, 10);
    } else if (trimmed.match(/^\d+\./)) {
      addText(`  ${trimmed}`, 10);
    } else if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
      addText(trimmed.replace(/\*\*/g, ""), 10, true);
    } else {
      addText(trimmed, 10);
    }
  }

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `OfferForge.AI — Page ${i} of ${totalPages}`,
      margin,
      doc.internal.pageSize.getHeight() - 10
    );
  }

  // Download
  doc.save(`${agentName.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}.pdf`);
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
