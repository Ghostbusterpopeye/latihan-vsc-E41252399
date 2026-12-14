# Pertemuan 11 — Panduan Bacaan untuk Dosen

Folder ini berisi ringkasan file utama dari tugas pertemuan 11 agar mudah dibaca:

```text
pertemuan-11/
├── .eslintrc.json
├── .prettierrc
├── ANALISIS.md
├── README.md
├── ci.yml
├── jest.config.js
├── src/
│   ├── ShoppingCart.js
│   └── User.js
└── tests/
    ├── ShoppingCart.test.js
    └── User.test.js
```

| File                         | Isi                                             |
| ---------------------------- | ----------------------------------------------- |
| `src/User.js`                | Implementasi class `User` dan validasinya       |
| `tests/User.test.js`         | Unit test untuk `User` dengan struktur AAA      |
| `src/ShoppingCart.js`        | Implementasi `ShoppingCart` untuk tugas mandiri |
| `tests/ShoppingCart.test.js` | Unit test untuk `ShoppingCart`                  |
| `ci.yml`                     | Pipeline CI GitHub Actions                      |
| `ANALISIS.md`                | Analisis kasus dan roadmap 3 bulan              |
| `jest.config.js`             | Konfigurasi Jest dan coverage threshold         |
| `.eslintrc.json`             | Konfigurasi ESLint                              |
| `.prettierrc`                | Konfigurasi Prettier                            |

Catatan:

- File di folder ini adalah salinan referensi.
- Source of truth tetap berada di root repo: `src/`, `tests/`, `.github/workflows/ci.yml`, `ANALISIS.md`, `README.md`.
