const fs = require("node:fs/promises");
const path = require("node:path");
const { PDFDocument } = require("pdf-lib");

global.window = {};
require("../offline-media.js");

const root = path.resolve(__dirname, "..");
const sourcePath = path.join(root, "assets", "irodori-s2-2026.pdf");
const outputDirectory = path.join(root, "assets", "kaiwa-pages");

async function main() {
  const sourceBytes = await fs.readFile(sourcePath);
  const source = await PDFDocument.load(sourceBytes);
  await fs.mkdir(outputDirectory, { recursive: true });

  for (const [lesson, pageNumbers] of Object.entries(window.IRODORI_MEDIA.dialoguePages)) {
    if (!pageNumbers.length || pageNumbers.some(page => !Number.isInteger(page) || page < 1 || page > source.getPageCount())) {
      throw new Error(`Invalid dialogue page list for lesson ${lesson}.`);
    }

    const excerpt = await PDFDocument.create();
    const pages = await excerpt.copyPages(source, pageNumbers.map(page => page - 1));
    pages.forEach(page => excerpt.addPage(page));

    const destination = path.join(outputDirectory, `L${String(lesson).padStart(2, "0")}.pdf`);
    await fs.writeFile(destination, await excerpt.save());
    console.log(`Lesson ${lesson}: copied ${pageNumbers.length} page(s)`);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
