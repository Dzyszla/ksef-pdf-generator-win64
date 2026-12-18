# Instrukcja kompilacji i uruchamiania aplikacji CLI

## Wymagania

- Node.js w wersji 18 lub wyższej
- npm

## Kroki kompilacji

1. **Zainstaluj zależności** (jeśli jeszcze nie zostały zainstalowane):
   ```bash
   npm install
   ```

2. **Skompiluj aplikację**:
   ```bash
   npm run build
   ```

## Użycie skompilowanej aplikacji

### Użycie pliku .exe (Windows)

#### Generowanie faktury PDF:
```bash
ksef-pdf-generator.exe -i invoice.xml -o invoice.pdf -t invoice --nrKSeF "1111111111-20251107-080080679C57-14" --acquisitionDate "07.11.2025 08:15:30" --qrCode "https://qr.ksef.mf.gov.pl/invoice/{nip}/{p1}/{hash}" --watermark "Faktura"
```

#### Generowanie faktury PDF dla trybu OFFLINE:
```bash
ksef-pdf-generator.exe -i invoice.xml -o invoice.pdf -t invoice --nrKSeF "123-2025-ABC" --qrCode "https://qr.ksef.mf.gov.pl/invoice/{nip}/{p1}/{hash}" --qr2Code "https://qr.ksef.mf.gov.pl/certificate/Nip/1111111111/{nip}/01F20A5D352AE590/..."
```

#### Generowanie UPO PDF:
```bash
ksef-pdf-generator.exe -i upo.xml -t upo -o upo.pdf
```

#### Generowanie faktury PDF w strumieniu z użyciem parametrów dla kodu QR:
```bash
ksef-pdf-generator.exe --stream -t invoice --nrKSeF "123-2025-ABC" --qrCode "https://qr.ksef.mf.gov.pl/invoice/{nip}/{p1}/{hash}" < invoice.xml > invoice.pdf
```

#### Generowanie faktury PDF w innym języku:
```bash
ksef-pdf-generator.exe ... --lang "lang\en.json"
```
Plik z tłumaczeniami może być zlokalizowany w dowolnym miejscu. Musi zawierać komplet kluczy w strukturze zgodnej z plikiem `pl.ts` (brakujące klucze zostaną wyświetlone w dokumencie jako nazwy kluczy).

Repozytorium **nie zawiera** gotowych plików `*.json` - tłumaczenia są trzymane w źródłach TypeScript: [src/lib-public/i18n/lang/pl.ts](src/lib-public/i18n/lang/pl.ts) i [src/lib-public/i18n/lang/en.ts](src/lib-public/i18n/lang/en.ts). Plik JSON można uzyskać na jeden z dwóch sposobów:

1. **Wygenerować ze źródeł** (po `npm install`):
   ```bash
   generate-lang-json.bat
   ```
   (lub `node scripts/generate-lang-json.cjs`). Powstają pliki `src/lib-public/i18n/lang/pl.json` i `en.json`.
2. **Przygotować ręcznie** - przepisać zawartość obiektu `pl` (lub `en`) z pliku `.ts` do pliku JSON (klucze w cudzysłowach, bez przecinka za ostatnim elementem) i przetłumaczyć wartości na wybrany język.

Aby dodać nowy język, wygenerowany `en.json` skopiuj pod nową nazwą (np. `de.json`), przetłumacz wartości i wskaż go parametrem `--lang`.


### Pomoc:
```bash
ksef-pdf-generator.exe --help
```

## Parametry

- `-i, --input <ścieżka>` - Ścieżka do pliku XML wejściowego (wymagane w trybie plikowym)
- `-o, --output <ścieżka>` - Ścieżka do pliku PDF wyjściowego (opcjonalne, tylko w trybie plikowym, domyślnie: nazwa pliku wejściowego z rozszerzeniem .pdf)
- `-t, --type <typ>` - Typ dokumentu: `invoice` lub `upo` (wymagane). `invoice` obsługuje FA(1), FA(2), FA(3), FA_RR(1) oraz PEF (UBL `Invoice`/`CreditNote` - faktura podstawowa, korygująca i specyfikacja); rodzaj rozpoznawany jest automatycznie.
- `--nrKSeF <wartość>` - Numer KSeF. Dla faktury w trybie plikowym parametr można pominąć, jeżeli nazwa pliku XML (bez rozszerzenia) jest numerem KSeF, np. `1111111111-20251107-080080679C57-14.xml`.
- `--acquisitionDate <data>` - Data nadania numeru KSeF (opcjonalne dla faktur)
- `--qrCode <url>` - URL kodu QR (wymagane dla faktur); obsługuje parametry `{hash}`, `{nip}`, `{p1}`. Dla PEF `{nip}` to NIP sprzedawcy z `AccountingSupplierParty` (pierwszy 10-cyfrowy identyfikator z `PartyTaxScheme/CompanyID`, `PartyLegalEntity/CompanyID` lub `EndpointID`, bez prefiksu `PL`), a `{p1}` to `IssueDate`.
- `--qr2Code <url>` - URL kodu QR2 (dla faktur w trybie OFFLINE)
- `--stream` - Tryb strumieniowy: XML ze stdin, PDF do stdout
- `--watermark <tekst>` - Tekst umieszczany w tle strony (znak wodny) - dla faktur i UPO
- `--creator <tekst>` - Nazwa aplikacji tworzącej dokument, zapisywana w metadanych PDF (pole `Creator`; domyślnie „Brak danych”). Pole `Producer` generator ustawia automatycznie.
- `--lang <ścieżka>` - Generowanie faktury w innym języku - w parametrze <ścieżka> plik json z tłumaczeniami dla dokumentu. Pliki `pl.json` i `en.json` nie są częścią repozytorium - generuje się je ze źródeł `pl.ts` / `en.ts` poleceniem `node scripts/generate-lang-json.cjs` (lub `generate-lang-json.bat`); szczegóły w sekcji „Generowanie faktury PDF w innym języku”. Po aktualizacji z upstream wygeneruj je ponownie.
- `-h, --help` - Wyświetla pomoc

## Uwagi

- **Wymagany Node.js**: Aplikacja wymaga zainstalowanego Node.js (v18+) na systemie docelowym
- **Zależności**: Wszystkie zależności muszą być zainstalowane przez `npm install` przed uruchomieniem
- **Tryb strumieniowy**: Tryb strumieniowy (`--stream`) jest idealny do integracji z innymi aplikacjami
- **Komunikaty błędów**: W trybie strumieniowym wszystkie komunikaty błędów są zapisywane do stderr, a dane wyjściowe (PDF) do stdout
