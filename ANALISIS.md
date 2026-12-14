# Analisis Kasus: 15 Developer Tanpa CI/CD dan Proses Integrasi Tidak Standar

## 1. Identifikasi Masalah

Kasus: 15 developer melakukan commit langsung ke `main`, tanpa CI/CD, coverage test hanya 25%, dan bug production terjadi setiap minggu.

| No  | Masalah                                          | Dampak                                                                            |
| --- | ------------------------------------------------ | --------------------------------------------------------------------------------- |
| 1   | Developer commit langsung ke `main` tanpa review | Kualitas kode tidak terjaga, regresi dan konflik sulit dilacak                    |
| 2   | Tidak ada CI/CD                                  | Perubahan tidak teruji otomatis, deployment manual, risiko bug ke produksi tinggi |
| 3   | Coverage test hanya 25%                          | Sebagian besar kode tidak terverifikasi, bug jarang terdeteksi sebelum rilis      |
| 4   | Bug production terjadi setiap minggu             | Kepercayaan user turun, biaya perbaikan post-deployment lebih besar               |
| 5   | Tidak ada standar format dan lint                | Gaya kode tidak konsisten, sulit dibaca dan dirawat oleh 15 developer             |
| 6   | Tidak ada batasan akses branch `main`            | Siapa pun dapat mengubah branch produksi tanpa persetujuan                        |

### Akar Masalah

Standarisasi proses integrasi kode tidak ada: tidak ada aturan merge request, tidak ada pipeline test otomatis, tidak ada coverage minimum, dan tidak ada batan keamanan branch. Akibatnya, semua kualitas bergantung pada kebiasaan individu developer.

## 2. Standar yang Harus Diterapkan Pertama

| Prioritas | Periode     | Standar                                         | Alasan                                    | Aksi                                                           |
| --------- | ----------- | ----------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------- |
| 1         | Minggu 1-2  | Batasi branch `main` dan wajib merge request/PR | Memutus commit langsung ke `main`         | Aktifkan branch protection, setiap perubahan hanya lewat PR    |
| 2         | Minggu 1-2  | CI wajib sebelum merge                          | Menjamin setiap PR diuji otomatis         | Pasang pipeline `npm test`, `lint`, `format:check`, `coverage` |
| 3         | Minggu 3-4  | Coverage minimum dan laporan coverage           | Menaikkan kualitas unit test              | Tetapkan threshold coverage 70-80% dan artifact laporan        |
| 4         | Minggu 9-12 | Code review standar dan checklist               | Kualitas tidak hanya bergantung pada test | Setiap PR harus direview minimal 1 developer lain              |

## 3. Roadmap 3 Bulan

### Bulan 1 — Fondasi

- Proteksi branch `main`: hanya merge lewat PR.
- CI pipeline: test, lint, format check, coverage.
- Menetapkan aturan konventional commit dan style guide.
- Menetapkan coverage threshold awal.

### Bulan 2 — Peningkatan

- Menambah unit test untuk modul prioritas.
- Review PR wajib, checklist dan aturan minimum approval.
- Mengukur metrik: bug per minggu, lama merge PR, dan coverage.
- Mengintegrasikan coverage report yang mudah diakses.

### Bulan 3 — Otomasi Penuh

- Otomasi coverage gate dan kualitas code.
- CI/CD penuh untuk staging dan produksi.
- Monitoring pasca-deploy dan hotfix process.
- Budaya code review dan kualitas terukur.

## 4. Metrik Keberhasilan

| Metrik            | Baseline      | Target 3 Bulan |
| ----------------- | ------------- | -------------- |
| Coverage          | 25%           | 80%            |
| Bug production    | Tiap minggu   | < 1 per bulan  |
| Waktu merge PR    | Tidak terukur | < 48 jam       |
| Broken main       | Sering        | 0 per bulan    |
| Waktu code review | Tidak ada     | < 24 jam       |
