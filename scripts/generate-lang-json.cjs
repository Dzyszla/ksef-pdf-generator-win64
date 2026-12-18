// Generuje pliki tłumaczeń JSON (lang/*.json) na podstawie źródeł TS (lang/*.ts).
// Pliki JSON służą jako przykład / baza dla parametru --lang w CLI.
// Użycie: node scripts/generate-lang-json.cjs
const ts = require('typescript');
const { readFileSync, writeFileSync } = require('fs');
const { join } = require('path');

const langDir = join(__dirname, '..', 'src', 'lib-public', 'i18n', 'lang');
const languages = ['pl', 'en'];

function loadTranslations(lang) {
  const source = readFileSync(join(langDir, `${lang}.ts`), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });

  const module = { exports: {} };
  // Importy w plikach tłumaczeń dotyczą wyłącznie typów (usuwane przy transpilacji)
  const requireStub = id => {
    throw new Error(`Nieoczekiwany import "${id}" w pliku ${lang}.ts`);
  };
  new Function('module', 'exports', 'require', outputText)(module, module.exports, requireStub);

  const translations = module.exports[lang];
  if (!translations || typeof translations !== 'object') {
    throw new Error(`Plik ${lang}.ts nie eksportuje obiektu "${lang}"`);
  }
  return translations;
}

for (const lang of languages) {
  const outputPath = join(langDir, `${lang}.json`);
  writeFileSync(outputPath, `${JSON.stringify(loadTranslations(lang), null, 2)}\n`, 'utf8');
  console.log(`Zapisano ${outputPath}`);
}
