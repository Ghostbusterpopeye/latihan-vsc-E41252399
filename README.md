# Latihan Standarisi Coding — Pertemuan 11

## Deskripsi

Proyek ini berisi latihan pengujian dan integrasi kode menggunakan unit test, code coverage, lint, format check, dan pipeline GitHub Actions. Proyek mencakup implementasi `User`, `ShoppingCart`, analisis kasus, dan pipeline CI.

## Teknologi

- Node.js
- Jest
- ESLint
- Prettier
- GitHub Actions

## Cara Menjalankan

```bash
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
npm run coverage:check
```

## Coverage

Coverage minimum global:

- statements: 80%
- branches: 70%
- functions: 70%
- lines: 80%

## Struktur

```text
.github/workflows/ci.yml
ANALISIS.md
jest.config.js
src/User.js
src/ShoppingCart.js
tests/User.test.js
tests/ShoppingCart.test.js
```

## Author

- Nama: [Nama Anda]
- NIM: [NIM Anda]

## Catatan

- Commit mengikuti pola conventional commit.
- Setiap perubahan sebaiknya melewati merge request dan pipeline CI.
- Laporan coverage tersedia dari pipeline GitHub Actions dan output lokal `npm run test:coverage`.
