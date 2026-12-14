# Output Penting — Pertemuan 12

## 1. Persiapan Awal

### Perintah

```bash
git --version
python --version
code --version
```

### Output penting

```text
git version 2.55.0.windows.5
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.
1.149.0
```

Catatan:
- Di environment ini, Python hanya tersedia lewat launcher `py`, jadi perintah Python dijalankan dengan `py -m ...`.

```bash
py --version
```

```text
Python 3.13.4
```

Catatan tambahan:
- Panduan memakai Python `3.11`.
- Lokal tersedia Python `3.13`.
- CI tetap memakai `Python 3.11` sesuai konfigurasi workflow.

## 2. Latihan 1 — Pre-commit

### Perintah

```bash
pre-commit install
pre-commit run --all-files
```

### Catatan hasil

- Hook `ruff` dan `ruff-format` disiapkan.
- Uji hook dilakukan dengan membuat `main.py` dalam kondisi tidak rapi, lalu commit dicoba.
- Setelah hook memperbaiki / memvalidasi format, kode dikembalikan ke bentuk standar dan commit dilanjutkan dengan pesan `feat: add basic function`.

## 3. Latihan 2 — GitHub Actions

### Perintah

```bash
git checkout -b fitur-rusak
git add src/main.py
git commit -m "test: break black formatting"
git push origin fitur-rusak
```

### Hasil

- Branch `fitur-rusak` disiapkan untuk membuat Pull Request.
- PR ini diharapkan gagal pada `Format Check (Black)` karena `return a+b` tidak sesuai format Black.

## 4. Latihan 3 — Codecov

### Perintah

```bash
pytest --cov=. --cov-report=xml --cov-fail-under=50
```

### Catatan

- `kurang()` ditambahkan tanpa test dulu untuk memperlihatkan penurunan coverage.
- PR yang memuat `kurang()` tanpa test akan menurunkan persentase coverage.
- Repo perlu didaftarkan ke Codecov, dan secret `CODECOV_TOKEN` perlu ditambahkan di GitHub.

## 5. Tugas Akhir

### Perintah

```bash
ruff check .
black --check .
pytest --cov=. --cov-report=term-missing --cov-fail-under=80
```

### Hasil yang diharapkan

- Semua lint dan format check lulus.
- Coverage di atas `80%`.
- PR dari branch `tugas-akhir` lulus pada pipeline.
- Push langsung ke `main` harusnya ditolak jika branch protection aktif.
