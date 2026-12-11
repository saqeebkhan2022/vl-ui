import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const filePath = path.join(
    process.cwd(),
    "content",
    "VictoryLineCMAlicense2027.pdf"
  );
  const pdf = await readFile(filePath);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Disposition": 'inline; filename="VictoryLineCMAlicense2027.pdf"',
      "Content-Type": "application/pdf",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
    },
  });
}
