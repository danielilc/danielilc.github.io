/*
 * A tiny dependency-free PDF endpoint keeps the CV button functional while
 * avoiding a large binary asset in the repository. Replace `lines` with the
 * applicant's final verified academic record before deployment.
 */
export const dynamic = "force-static";

function escapePdfText(value: string) {
  return value.replace(/([\\()])/g, "\\$1");
}

function createPdf() {
  const lines = [
    "STUDENT ENGINEER / LITHUANIA",
    "",
    "PROFILE",
    "Student engineer connecting software, electronics, and environmental observation.",
    "Focused on building testable systems and documenting the evidence behind each iteration.",
    "",
    "SELECTED PROJECTS",
    "Autonomous Greenhouse Node - Arduino control, environmental sensing, data logging",
    "RiverWatch Field Kit - Raspberry Pi, water-quality sensors, Python data pipeline",
    "",
    "TECHNICAL TOOLKIT",
    "Software: Python, C++, JavaScript, Git",
    "Hardware: Arduino, Raspberry Pi, circuit design, sensor calibration",
    "Science: data analysis, field research, statistics, technical writing",
    "",
    "CONTACT",
    "danielius.ilcisin@gmail.com  |  github.com/danielilc",
    "",
    "Portfolio companion / Update with verified education and awards before submission.",
  ];

  const textCommands = lines
    .map((line, index) => {
      const size = line === "PROFILE" || line === "SELECTED PROJECTS" || line === "TECHNICAL TOOLKIT" || line === "CONTACT" ? 11 : 9;
      const weight = size === 11 ? "/F2" : "/F1";
      const y = 730 - index * 27;
      return `BT ${weight} ${size} Tf 56 ${y} Td (${escapePdfText(line)}) Tj ET`;
    })
    .join("\n");

  const stream = [
    "0.063 0.725 0.506 rg 56 790 48 4 re f",
    "0.94 0.96 0.95 rg",
    "BT /F2 25 Tf 56 755 Td (DANIELIUS ILCISIN) Tj ET",
    "0.51 0.59 0.55 rg",
    textCommands,
  ].join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${Buffer.byteLength(stream, "ascii")} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  ];

  let pdf = "%PDF-1.4\n% DILAB Academic CV\n";
  const offsets: number[] = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, "ascii"));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "ascii");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  pdf += offsets.slice(1).map((offset) => `${offset.toString().padStart(10, "0")} 00000 n \n`).join("");
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return Buffer.from(pdf, "ascii");
}

export function GET() {
  return new Response(createPdf(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="danielius-ilcisin-academic-cv.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
