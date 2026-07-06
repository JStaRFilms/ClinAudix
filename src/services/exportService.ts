import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { saveAs } from 'file-saver';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  WidthType,
  BorderStyle,
  ShadingType,
  AlignmentType,
  PageBreak,
  Header,
  Footer,
  PageNumber
} from 'docx';
import type { AuditMetadata, AuditResponses } from './storage';
import type { CorrectiveActionPlan } from '../components/CorrectiveActionPlanBuilder';
import type { Unit } from '../data/checklists';

// --- Shared Score Calculation Helper ---
export const calculateScores = (unit: Unit, responses: AuditResponses) => {
  let totalScore = 0;
  let maxPossibleScore = 0;
  let auditedCount = 0;
  let totalItems = 0;

  const domains = unit.domains.map((domain) => {
    let dScore = 0;
    let dMax = 0;
    let dAudited = 0;

    domain.items.forEach((item) => {
      totalItems++;
      const resp = responses[item.id];
      if (resp && resp.value !== null) {
        dAudited++;
        auditedCount++;
        let points = 0;
        if (resp.value === 'yes') points = 5;
        else if (resp.value === 'no') points = 1;
        else points = resp.value;

        dScore += points;
        dMax += 5;
      }
    });

    const percent = dMax > 0 ? Math.round((dScore / dMax) * 100) : 0;
    return {
      id: domain.id,
      name: domain.name,
      score: dScore,
      max: dMax,
      percent,
      audited: dAudited,
      total: domain.items.length,
    };
  });

  totalScore = domains.reduce((sum, d) => sum + d.score, 0);
  maxPossibleScore = domains.reduce((sum, d) => sum + d.max, 0);
  const overallPercent = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;

  return {
    totalScore,
    maxPossibleScore,
    overallPercent,
    auditedCount,
    totalItems,
    domains,
  };
};

export const getZone = (percent: number) => {
  if (percent >= 90) {
    return {
      label: 'Green Zone (Excellent)',
      colorHex: '#10b981',
      colorRgb: [16, 185, 129],
      desc: 'Sustained excellence. Maintain standard monthly monitoring protocols.',
      needsCap: false,
    };
  } else if (percent >= 75) {
    return {
      label: 'Amber Zone (Needs Improvement)',
      colorHex: '#f59e0b',
      colorRgb: [245, 158, 11],
      desc: 'Action plan required. Identify lowest scoring domains and implement fixes within 14 days.',
      needsCap: true,
    };
  } else {
    return {
      label: 'Red Zone (Critical Risk)',
      colorHex: '#f43f5e',
      colorRgb: [244, 63, 94],
      desc: 'Critical risk. Requires immediate escalation, weekly spot-checks, and a detailed Corrective Action Plan.',
      needsCap: true,
    };
  }
};

export const getSafeFilename = (hospitalName: string, unitName: string, date: string, ext: string) => {
  const facility = (hospitalName || 'ClinAudix').trim();
  const unitStr = (unitName || 'Audit').trim();
  const dateStr = (date || new Date().toISOString().split('T')[0]).trim();
  const rawName = `${facility}_${unitStr}_Audit_${dateStr}`;
  const safeName = rawName.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_');
  return `${safeName}.${ext}`;
};

// --- Check if CAP is filled helper ---
const isCapPlanFilled = (cap: CorrectiveActionPlan) => {
  return (
    (cap.deficiency && cap.deficiency.trim().length > 0) ||
    (cap.rootCauseNarrative && cap.rootCauseNarrative.trim().length > 0) ||
    cap.steps.some(s => s.action.trim().length > 0) ||
    (cap.managerSignature && cap.managerSignature.trim().length > 0)
  );
};

// --- jsPDF PDF Export ---
export const exportToPdf = (
  metadata: AuditMetadata,
  unit: Unit,
  responses: AuditResponses,
  cap: CorrectiveActionPlan
) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const stats = calculateScores(unit, responses);
  const zone = getZone(stats.overallPercent);

  // 1. Draw Title Header block (with branding)
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 28, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('ClinAudix', 15, 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(156, 163, 175); // gray-400
  doc.text('CLINICAL QUALITY AUDIT PORTAL', 15, 22);

  doc.setFontSize(9);
  doc.setTextColor(129, 140, 248); // indigo-400
  doc.text('clinaudix.jstarstudios.com', 195, 17, { align: 'right' });

  // 2. Audit Information and Score box
  let currentY = 38;

  // Metadata block (left side)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105); // slate-600
  doc.text('AUDIT RECORD DETAILS', 15, currentY);
  currentY += 5;

  const infoRows = [
    ['Facility:', `${metadata.hospitalName || 'Not Set'} ${metadata.location ? `(${metadata.location})` : ''}`],
    ['Unit/Ward:', unit.name],
    ['Auditor:', metadata.auditorName || 'Not Set'],
    ['Audit Date:', metadata.auditDate || 'Not Set']
  ];

  infoRows.forEach(([label, val]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(label, 15, currentY);
    
    doc.setFont('helvetica', 'normal');
    doc.text(val, 42, currentY);
    currentY += 5.5;
  });

  // Score Box (right side)
  const scoreBoxX = 135;
  const scoreBoxY = 35;
  const scoreBoxW = 60;
  const scoreBoxH = 28;

  // Fill background for score standing
  doc.setFillColor(zone.colorRgb[0], zone.colorRgb[1], zone.colorRgb[2]);
  doc.rect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH, 'F');

  // Score percent text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text(`${stats.overallPercent}%`, scoreBoxX + scoreBoxW / 2, scoreBoxY + 11, { align: 'center' });

  // Standing label text
  doc.setFontSize(8.5);
  doc.text(zone.label, scoreBoxX + scoreBoxW / 2, scoreBoxY + 18, { align: 'center' });

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(229, 231, 235); // gray-200
  doc.text('OVERALL COMPLIANCE SCORE', scoreBoxX + scoreBoxW / 2, scoreBoxY + 24, { align: 'center' });

  // 3. Domain Performance Breakdown Table
  currentY = Math.max(currentY, scoreBoxY + scoreBoxH) + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('DOMAIN PERFORMANCE BREAKDOWN', 15, currentY);
  currentY += 3;

  const domainHeaders = [['Domain', 'Audited Items', 'Points', 'Compliance %']];
  const domainRows = stats.domains.map(d => [
    d.name,
    `${d.audited} of ${d.total}`,
    `${d.score} / ${d.max}`,
    `${d.percent}%`
  ]);

  autoTable(doc, {
    startY: currentY,
    head: domainHeaders,
    body: domainRows,
    theme: 'striped',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8, textColor: [15, 23, 42] },
    columnStyles: {
      0: { cellWidth: 100 },
      1: { cellWidth: 30, halign: 'center' },
      2: { cellWidth: 25, halign: 'center' },
      3: { cellWidth: 25, halign: 'center' }
    },
    margin: { left: 15, right: 15 }
  });

  // 4. Checklist responses
  doc.addPage();
  currentY = 18;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(71, 85, 105);
  doc.text('DETAILED AUDIT RESPONSES', 15, currentY);
  currentY += 3.5;

  const responseHeaders = [['Item Name / Clinical Description', 'Rating', 'Auditor Comment']];
  const responseRows: any[] = [];

  unit.domains.forEach(domain => {
    // Add domain title separator row
    responseRows.push([
      {
        content: domain.name.toUpperCase(),
        colSpan: 3,
        styles: { fillColor: [241, 245, 249], fontStyle: 'bold', textColor: [79, 70, 229] }
      }
    ]);

    domain.items.forEach(item => {
      const resp = responses[item.id];
      let respText = 'Unrated';
      let scoreText = '';

      if (resp && resp.value !== null) {
        if (resp.value === 'yes') {
          respText = 'Yes';
          scoreText = '(5/5)';
        } else if (resp.value === 'no') {
          respText = 'No';
          scoreText = '(1/5)';
        } else {
          respText = `${resp.value}/5`;
          scoreText = `(${resp.value}/5)`;
        }
      }

      const displayResponse = resp ? `${respText} ${scoreText}` : 'Unrated';

      responseRows.push([
        {
          content: `${item.name}\n${item.description}`,
          styles: { fontStyle: 'normal' }
        },
        displayResponse,
        resp?.comment || ''
      ]);
    });
  });

  autoTable(doc, {
    startY: currentY,
    head: responseHeaders,
    body: responseRows,
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 7.5, textColor: [15, 23, 42], valign: 'middle' },
    columnStyles: {
      0: { cellWidth: 105 },
      1: { cellWidth: 30, halign: 'center' },
      2: { cellWidth: 45 }
    },
    margin: { left: 15, right: 15 }
  });

  // 5. Corrective Action Plan (if filled)
  if (isCapPlanFilled(cap)) {
    doc.addPage();
    currentY = 18;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(71, 85, 105);
    doc.text('CORRECTIVE ACTION PLAN (CAP)', 15, currentY);
    currentY += 5;

    // Deficiency Description
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('1. Specific Deficiency Description', 15, currentY);
    currentY += 3;

    autoTable(doc, {
      startY: currentY,
      body: [[cap.deficiency || 'No deficiency description provided.']],
      theme: 'plain',
      bodyStyles: { fillColor: [254, 243, 199], textColor: [120, 53, 4], fontSize: 8, fontStyle: 'italic' },
      margin: { left: 15, right: 15 }
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;

    // RCA
    doc.setFont('helvetica', 'bold');
    doc.text('2. Root Cause Analysis (RCA)', 15, currentY);
    currentY += 3;

    const rcaCategories: string[] = [];
    if (cap.rootCauses.protocol) rcaCategories.push('Process/Protocol Gap');
    if (cap.rootCauses.training) rcaCategories.push('Training/Knowledge Gap');
    if (cap.rootCauses.resources) rcaCategories.push('Resources/Equipment Deficiency');
    if (cap.rootCauses.culture) rcaCategories.push('Behavioral/Culture Gap');
    if (cap.rootCauses.staffing) rcaCategories.push('Staffing Shortage');

    const selectedCausesStr = rcaCategories.join(', ') || 'No specific categories flagged.';
    const narrativeText = cap.rootCauseNarrative || 'No narrative provided.';

    autoTable(doc, {
      startY: currentY,
      body: [
        ['Identified Causes:', selectedCausesStr],
        ['Root Cause Narrative:', narrativeText]
      ],
      theme: 'grid',
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 45 },
        1: { cellWidth: 135 }
      },
      bodyStyles: { fontSize: 7.5, textColor: [15, 23, 42] },
      margin: { left: 15, right: 15 }
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;

    // SMART Steps
    doc.setFont('helvetica', 'bold');
    doc.text('3. Corrective Action Steps (SMART)', 15, currentY);
    currentY += 3;

    const stepHeaders = [['Step Type', 'Action Item', 'Owner', 'Deadline', 'Success Indicator']];
    const stepRows = cap.steps.map(s => [
      s.type || 'Intervention',
      s.action || 'No action specified',
      s.owner || 'Unassigned',
      s.deadline || '-',
      s.indicator || '-'
    ]);

    autoTable(doc, {
      startY: currentY,
      head: stepHeaders,
      body: stepRows,
      theme: 'grid',
      headStyles: { fillColor: [180, 83, 9], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 }, // Amber tone
      bodyStyles: { fontSize: 7.5, textColor: [15, 23, 42] },
      columnStyles: {
        0: { cellWidth: 35 },
        1: { cellWidth: 60 },
        2: { cellWidth: 30 },
        3: { cellWidth: 25 },
        4: { cellWidth: 30 }
      },
      margin: { left: 15, right: 15 }
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;

    // Resources Needed
    doc.setFont('helvetica', 'bold');
    doc.text('4. Resource & Support Requests', 15, currentY);
    currentY += 3;

    autoTable(doc, {
      startY: currentY,
      body: [
        ['Equipment & Supplies:', cap.resourcesNeeded.equipment || 'None specified'],
        ['Staff Training & Education:', cap.resourcesNeeded.training || 'None specified'],
        ['Technology & Support:', cap.resourcesNeeded.it || 'None specified']
      ],
      theme: 'grid',
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 50 },
        1: { cellWidth: 130 }
      },
      bodyStyles: { fontSize: 7.5, textColor: [15, 23, 42] },
      margin: { left: 15, right: 15 }
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;

    // Verification and Signatures
    doc.setFont('helvetica', 'bold');
    doc.text('5. Authorization & Verification', 15, currentY);
    currentY += 3;

    autoTable(doc, {
      startY: currentY,
      body: [
        ['Ward Manager Signature:', cap.managerSignature || 'Unsigned'],
        ['Follow-up Spot-Check Date:', cap.verificationDate || 'Not specified']
      ],
      theme: 'plain',
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 50 },
        1: { cellWidth: 130 }
      },
      bodyStyles: { fontSize: 8, textColor: [15, 23, 42] },
      margin: { left: 15, right: 15 }
    });
  }

  // 6. Draw subtle headers & footers on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    // Footer divider line
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.setLineWidth(0.2);
    doc.line(15, 282, 195, 282);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184); // slate-400
    
    // Left side info
    doc.text('ClinAudix Clinical Quality Portal | clinaudix.jstarstudios.com', 15, 287);
    
    // Right side page number
    doc.text(`Page ${i} of ${totalPages}`, 195, 287, { align: 'right' });
  }

  const filename = getSafeFilename(metadata.hospitalName, unit.name, metadata.auditDate, 'pdf');
  doc.save(filename);
};

// --- Docx Word Export ---
export const exportToDocx = async (
  metadata: AuditMetadata,
  unit: Unit,
  responses: AuditResponses,
  cap: CorrectiveActionPlan
) => {
  const stats = calculateScores(unit, responses);
  const zone = getZone(stats.overallPercent);

  // Border styles
  const borderSingle = { style: BorderStyle.SINGLE, size: 1, color: "E2E8F0" };
  const cellBorders = { top: borderSingle, bottom: borderSingle, left: borderSingle, right: borderSingle };
  const cellPadding = { top: 100, bottom: 100, left: 150, right: 150 };

  // 1. Setup Document structure
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 22, // 11pt default
            color: "0F172A" // slate-900
          }
        }
      },
      paragraphStyles: [
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { size: 32, bold: true, font: "Arial", color: "1E3A8A" }, // Navy
          paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 }
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { size: 24, bold: true, font: "Arial", color: "4F46E5" }, // Indigo
          paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 1 }
        }
      ]
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 }, // US Letter
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
          }
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "ClinAudix Clinical Quality Portal | clinaudix.jstarstudios.com",
                    size: 16,
                    color: "94A3B8"
                  })
                ]
              })
            ]
          })
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({ text: "Page ", size: 16, color: "94A3B8" }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "94A3B8" })
                ]
              })
            ]
          })
        },
        children: [] // Will populate programmatically
      }
    ]
  });

  const children: any[] = [];

  // Title branding banner text
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [
        new TextRun({ text: "ClinAudix Quality Audit Report", bold: true })
      ]
    })
  );

  children.push(
    new Paragraph({
      spacing: { after: 360 },
      children: [
        new TextRun({ text: "Generated on: ", size: 18, color: "64748B" }),
        new TextRun({ text: new Date().toLocaleDateString(), size: 18, color: "64748B", bold: true })
      ]
    })
  );

  // Metadata & Score block (as structured table)
  // Total width: 9360 DXA
  const metaTable = new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3500, 5860],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 3500, type: WidthType.DXA },
            shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Facility & Location:", bold: true, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 5860, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: `${metadata.hospitalName || 'Not Set'} ${metadata.location ? `(${metadata.location})` : ''}`, size: 18 })] })]
          })
        ]
      }),
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 3500, type: WidthType.DXA },
            shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Unit / Ward Name:", bold: true, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 5860, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: unit.name, size: 18 })] })]
          })
        ]
      }),
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 3500, type: WidthType.DXA },
            shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Auditor Name:", bold: true, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 5860, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: metadata.auditorName || 'Not Set', size: 18 })] })]
          })
        ]
      }),
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 3500, type: WidthType.DXA },
            shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Date of Audit:", bold: true, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 5860, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: metadata.auditDate || 'Not Set', size: 18 })] })]
          })
        ]
      }),
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 3500, type: WidthType.DXA },
            shading: { fill: "E0F2FE", type: ShadingType.CLEAR }, // light blue
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Compliance Rating:", bold: true, size: 18, color: "0369A1" })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 5860, type: WidthType.DXA },
            shading: { fill: "F0FDFA", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: `${stats.overallPercent}% `, bold: true, size: 22, color: "0D9488" }),
                  new TextRun({ text: `— ${zone.label}`, bold: true, size: 18, color: "0F172A" })
                ]
              })
            ]
          })
        ]
      })
    ]
  });

  children.push(metaTable);
  children.push(new Paragraph({ spacing: { before: 240, after: 120 } }));

  // Domain Breakdown Header
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      children: [new TextRun({ text: "Domain Performance Breakdown", bold: true })]
    })
  );

  // Domains table
  // Columns: Domain (4360), Audited Items (1800), Points Scored (1700), Compliance (1500)
  // Total: 9360 DXA
  const domTableRows = [
    new TableRow({
      children: [
        new TableCell({
          borders: cellBorders,
          width: { size: 4360, type: WidthType.DXA },
          shading: { fill: "1E293B", type: ShadingType.CLEAR },
          margins: cellPadding,
          children: [new Paragraph({ children: [new TextRun({ text: "Domain", bold: true, color: "FFFFFF", size: 18 })] })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 1800, type: WidthType.DXA },
          shading: { fill: "1E293B", type: ShadingType.CLEAR },
          margins: cellPadding,
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Audited Items", bold: true, color: "FFFFFF", size: 18 })] })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 1700, type: WidthType.DXA },
          shading: { fill: "1E293B", type: ShadingType.CLEAR },
          margins: cellPadding,
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Points Scored", bold: true, color: "FFFFFF", size: 18 })] })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 1500, type: WidthType.DXA },
          shading: { fill: "1E293B", type: ShadingType.CLEAR },
          margins: cellPadding,
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Compliance %", bold: true, color: "FFFFFF", size: 18 })] })]
        })
      ]
    })
  ];

  stats.domains.forEach(d => {
    domTableRows.push(
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 4360, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: d.name, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1800, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `${d.audited} of ${d.total}`, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1700, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `${d.score} / ${d.max}`, size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1500, type: WidthType.DXA },
            margins: cellPadding,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `${d.percent}%`, bold: true, size: 18 })] })]
          })
        ]
      })
    );
  });

  children.push(new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [4360, 1800, 1700, 1500],
    rows: domTableRows
  }));

  // Page break before detailed responses
  children.push(new Paragraph({ children: [new PageBreak()] }));

  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: "Detailed Checklist Audit Responses", bold: true })]
    })
  );

  // Grouped by domains, we can render each domain's answers
  unit.domains.forEach(domain => {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 180, after: 120 },
        children: [new TextRun({ text: domain.name, bold: true })]
      })
    );

    // Columns: Checklist Item Name & Description (5000), Answer/Score (1500), Comments (2860)
    // Total: 9360
    const itemRows = [
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 5000, type: WidthType.DXA },
            shading: { fill: "334155", type: ShadingType.CLEAR }, // gray-700
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Checklist Item & Clinical Intent", bold: true, color: "FFFFFF", size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1500, type: WidthType.DXA },
            shading: { fill: "334155", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Rating", bold: true, color: "FFFFFF", size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 2860, type: WidthType.DXA },
            shading: { fill: "334155", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Auditor Comment", bold: true, color: "FFFFFF", size: 18 })] })]
          })
        ]
      })
    ];

    domain.items.forEach(item => {
      const resp = responses[item.id];
      let ratingText = "Unrated";
      if (resp && resp.value !== null) {
        if (resp.value === "yes") ratingText = "Yes (5/5)";
        else if (resp.value === "no") ratingText = "No (1/5)";
        else ratingText = `${resp.value}/5`;
      }

      itemRows.push(
        new TableRow({
          children: [
            new TableCell({
              borders: cellBorders,
              width: { size: 5000, type: WidthType.DXA },
              margins: cellPadding,
              children: [
                new Paragraph({ children: [new TextRun({ text: item.name, bold: true, size: 18 })] }),
                new Paragraph({ children: [new TextRun({ text: item.description, size: 16, color: "475569" })] })
              ]
            }),
            new TableCell({
              borders: cellBorders,
              width: { size: 1500, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: ratingText, bold: true, size: 18 })] })]
            }),
            new TableCell({
              borders: cellBorders,
              width: { size: 2860, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ children: [new TextRun({ text: resp?.comment || "—", size: 18, color: resp?.comment ? "0F172A" : "64748B" })] })]
            })
          ]
        })
      );
    });

    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [5000, 1500, 2860],
        rows: itemRows
      })
    );
    children.push(new Paragraph({ spacing: { after: 120 } }));
  });

  // 5. Corrective Action Plan (CAP) (if filled)
  if (isCapPlanFilled(cap)) {
    children.push(new Paragraph({ children: [new PageBreak()] }));

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "Corrective Action Plan (CAP)", bold: true })]
      })
    );

    // Section 1: Deficiency
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "1. Specific Deficiency Description", bold: true })]
      })
    );

    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [9360],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 9360, type: WidthType.DXA },
                shading: { fill: "FEF3C7", type: ShadingType.CLEAR }, // yellow background
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.deficiency || "No description provided.", size: 18, italics: true, color: "78350F" })] })]
              })
            ]
          })
        ]
      })
    );

    children.push(new Paragraph({ spacing: { before: 120, after: 120 } }));

    // Section 2: Root Cause Analysis (RCA)
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "2. Root Cause Analysis (RCA)", bold: true })]
      })
    );

    const rcaCategories: string[] = [];
    if (cap.rootCauses.protocol) rcaCategories.push('Process/Protocol Gap');
    if (cap.rootCauses.training) rcaCategories.push('Training/Knowledge Gap');
    if (cap.rootCauses.resources) rcaCategories.push('Resources/Equipment Deficiency');
    if (cap.rootCauses.culture) rcaCategories.push('Behavioral/Culture Gap');
    if (cap.rootCauses.staffing) rcaCategories.push('Staffing Shortage');

    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3000, 6360],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3000, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "Identified Causes:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 6360, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: rcaCategories.join(', ') || 'None selected', size: 18 })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3000, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "RCA Narrative:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 6360, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.rootCauseNarrative || 'No narrative provided.', size: 18 })] })]
              })
            ]
          })
        ]
      })
    );

    children.push(new Paragraph({ spacing: { before: 120, after: 120 } }));

    // Section 3: SMART Action Steps
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "3. Corrective Action Steps (SMART)", bold: true })]
      })
    );

    const stepRows = [
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 2000, type: WidthType.DXA },
            shading: { fill: "B45309", type: ShadingType.CLEAR }, // amber
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Step Type", bold: true, color: "FFFFFF", size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 3360, type: WidthType.DXA },
            shading: { fill: "B45309", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Action Item", bold: true, color: "FFFFFF", size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1400, type: WidthType.DXA },
            shading: { fill: "B45309", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Owner", bold: true, color: "FFFFFF", size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1200, type: WidthType.DXA },
            shading: { fill: "B45309", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Deadline", bold: true, color: "FFFFFF", size: 18 })] })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 1400, type: WidthType.DXA },
            shading: { fill: "B45309", type: ShadingType.CLEAR },
            margins: cellPadding,
            children: [new Paragraph({ children: [new TextRun({ text: "Indicator", bold: true, color: "FFFFFF", size: 18 })] })]
          })
        ]
      })
    ];

    cap.steps.forEach(s => {
      stepRows.push(
        new TableRow({
          children: [
            new TableCell({
              borders: cellBorders,
              width: { size: 2000, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ children: [new TextRun({ text: s.type || 'Intervention', size: 18, bold: true })] })]
            }),
            new TableCell({
              borders: cellBorders,
              width: { size: 3360, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ children: [new TextRun({ text: s.action || 'No action specified', size: 18 })] })]
            }),
            new TableCell({
              borders: cellBorders,
              width: { size: 1400, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ children: [new TextRun({ text: s.owner || 'Unassigned', size: 18 })] })]
            }),
            new TableCell({
              borders: cellBorders,
              width: { size: 1200, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: s.deadline || '-', size: 18 })] })]
            }),
            new TableCell({
              borders: cellBorders,
              width: { size: 1400, type: WidthType.DXA },
              margins: cellPadding,
              children: [new Paragraph({ children: [new TextRun({ text: s.indicator || '-', size: 18 })] })]
            })
          ]
        })
      );
    });

    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2000, 3360, 1400, 1200, 1400],
        rows: stepRows
      })
    );

    children.push(new Paragraph({ spacing: { before: 120, after: 120 } }));

    // Section 4: Resources needed
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "4. Resource & Support Requests", bold: true })]
      })
    );

    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3500, 5860],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3500, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "Equipment & Supplies:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 5860, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.resourcesNeeded.equipment || 'None requested', size: 18 })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3500, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "Staff Training & Education:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 5860, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.resourcesNeeded.training || 'None requested', size: 18 })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3500, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "Technology & Support:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 5860, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.resourcesNeeded.it || 'None requested', size: 18 })] })]
              })
            ]
          })
        ]
      })
    );

    children.push(new Paragraph({ spacing: { before: 120, after: 120 } }));

    // Section 5: Authorization & Sign-off
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "5. Authorization & Verification", bold: true })]
      })
    );

    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3500, 5860],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3500, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "Ward Manager Signature:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 5860, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.managerSignature || 'Unsigned', size: 18, italics: true })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3500, type: WidthType.DXA },
                shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: "Follow-up Spot-Check Date:", bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 5860, type: WidthType.DXA },
                margins: cellPadding,
                children: [new Paragraph({ children: [new TextRun({ text: cap.verificationDate || 'Not specified', size: 18 })] })]
              })
            ]
          })
        ]
      })
    );
  }

  // Push children programmatically to section
  (doc as any).sections[0].children = children;

  // Build and Save Blob
  const blob = await Packer.toBlob(doc);
  const filename = getSafeFilename(metadata.hospitalName, unit.name, metadata.auditDate, 'docx');
  saveAs(blob, filename);
};
