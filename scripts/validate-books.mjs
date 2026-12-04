import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const booksDir = path.join(rootDir, 'src/data/books');
const bookFiles = fs
  .readdirSync(booksDir)
  .filter((file) => file.endsWith('.ts'))
  .sort();

const errors = [];
const seenBookIds = new Set();
const seenStageIds = new Set();
let bookCount = 0;

for (const file of bookFiles) {
  const mod = await import(pathToFileURL(path.join(booksDir, file)).href);
  const exportedBooks = Object.values(mod).filter(
    (val) => val && typeof val === 'object' && 'chapters' in val && 'id' in val
  );

  if (exportedBooks.length === 0) {
    errors.push(`File src/data/books/${file} does not export a Book object`);
    continue;
  }

  for (const book of exportedBooks) {
    bookCount += 1;

    if (!book.id) {
      errors.push(`Book missing id in ${file}`);
    } else if (seenBookIds.has(book.id)) {
      errors.push(`Duplicate book.id: ${book.id}`);
    } else {
      seenBookIds.add(book.id);
    }

    if (book.status === 'available' && book.chapters.length === 0) {
      errors.push(`Available book "${book.id}" has no chapters`);
    }

    const seenChapIds = new Set();
    for (const chap of book.chapters) {
      if (seenChapIds.has(chap.id)) {
        errors.push(`Duplicate chapter.id "${chap.id}" in book "${book.id}"`);
      } else {
        seenChapIds.add(chap.id);
      }

      if (chap.stages.length === 0) {
        errors.push(`Chapter "${chap.id}" in "${book.id}" has no stages`);
      }

      for (const stage of chap.stages) {
        const ctx = `[${book.id}/${chap.id}/${stage.id}]`;

        if (seenStageIds.has(stage.id)) {
          errors.push(`${ctx} Duplicate stage.id across books`);
        } else {
          seenStageIds.add(stage.id);
        }

        if (!Array.isArray(stage.options) || stage.options.length < 2) {
          errors.push(`${ctx} Stage must have at least 2 options`);
        } else if (
          !Number.isInteger(stage.correct) ||
          stage.correct < 0 ||
          stage.correct >= stage.options.length
        ) {
          errors.push(
            `${ctx} Invalid correct index (${stage.correct}) for ${stage.options.length} options`
          );
        }

        if (stage.sliderMin >= stage.sliderMax) {
          errors.push(
            `${ctx} sliderMin (${stage.sliderMin}) must be < sliderMax (${stage.sliderMax})`
          );
        }
        if (stage.sliderDefault < stage.sliderMin || stage.sliderDefault > stage.sliderMax) {
          errors.push(
            `${ctx} sliderDefault (${stage.sliderDefault}) out of range [${stage.sliderMin}, ${stage.sliderMax}]`
          );
        }

        if (!stage.explanation || !stage.question || !stage.title) {
          errors.push(`${ctx} Missing title, question, or explanation`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`Book data validation failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `✓ Validated ${bookCount} book modules (${seenStageIds.size} stages, 0 duplicates, 0 errors)`
);
