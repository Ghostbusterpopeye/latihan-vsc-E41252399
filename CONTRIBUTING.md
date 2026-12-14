# Panduan Kontribusi (`CONTRIBUTING.md`)

Dokumen ini mengatur standar penggunaan Git untuk proyek kelompok agar riwayat perubahan konsisten, mudah diaudit, dan memudahkan proses kolaborasi serta _code review_.

## 1. Konvensi Penamaan Branch

Gunakan format berikut saat membuat _branch_ baru:
`<type>/<short-description>`

Aturan penulisan _branch_:

- Gunakan huruf kecil semua.
- Gunakan tanda hubung (`-`) sebagai pemisah kata (hindari spasi atau _underscore_ `_`).
- Tulis deskripsi singkat dan deskriptif (maksimal sekitar 50 karakter).
- Sertakan nomor tiket/isu bila tersedia, misalnya `feature/123-user-login`.

Tipe _branch_ yang digunakan:

- `feature/`: pengembangan fitur baru
- `fix/`: perbaikan _bug_
- `hotfix/`: perbaikan darurat pada _production_
- `refactor/`: perbaikan struktur kode tanpa mengubah perilaku utama
- `docs/`: perubahan dokumentasi
- `test/`: penambahan atau perbaikan _test_
- `chore/`: tugas pemeliharaan rutin / _maintenance_

## 2. Standar Commit Message (Conventional Commits)

Gunakan format _Conventional Commits_:
`<type>(<scope>): <subject>`

`<body>` (opsional)

`<footer>` (opsional)

Aturan penulisan _commit_:

- _Subject_ diawali huruf kecil dan tidak diakhiri titik (`.`).
- Gunakan _imperative mood_ (contoh: `add`, `fix`, `update`).
- Panjang _subject_ maksimal 50 karakter dan setiap baris _body_ maksimal 72 karakter.
- Pisahkan _subject_ dan _body_ dengan satu baris kosong.
- Cantumkan referensi isu di bagian _footer_ bila relevan (contoh: `Closes #123` atau `Refs: #456`).

## 3. Alur Kerja, Pull Request (PR), dan Code Review

1. Tarik perubahan terbaru (`pull` atau `rebase`) dari _branch_ utama sebelum membuat _branch_ baru.
2. Buat _branch_ sesuai standar dari _branch_ target yang disepakati tim.
3. Lakukan _commit_ kecil dan atomik (satu _commit_ untuk satu tujuan).
4. _Push_ _branch_ ke repositori jarak jauh lalu buka _Pull Request_ (PR).
5. Format judul PR mengikuti standar _commit_: `<type>(<scope>): <subject>`, sertakan deskripsi, _checklist_, dan referensi isu, serta jaga ukuran PR tetap kecil/terfokus.
6. Lakukan _self-review_ sebelum meminta _review_; _reviewer_ memberikan umpan balik konstruktif dengan label seperti `blocking:`, `nit:`, `question:`, atau `praise:`.
7. Jangan melakukan _merge_ tanpa _approval_ dan status pengecekan yang lulus; hapus _branch_ setelah proses _merge_ selesai.
