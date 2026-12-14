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
Python was not found; run without arguments to install from the Microsoft Store.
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

- Hook `ruff` dan `ruff-format` terpasang.
- Uji hook: file `main.py` dibuat tidak rapi, saat commit hook otomatis memperbaiki format.
- Commit final dengan pesan `feat: add basic function`.

## 3. Latihan 2 — GitHub Actions

### Perintah

```bash
git checkout -b fitur-rusak
git commit -m "test: break black formatting" --no-verify
git push origin fitur-rusak
```

### Catatan

- Branch `fitur-rusak` memakai `--no-verify` untuk melewati hook lokal agar format rusak tetap ter-commit.
- PR dari branch ini diharapkan gagal pada `Format Check (Black)` di CI.
- Ingatan langkah Branch Protection di GitHub untuk `main`:
  - Require a pull request before allowing merges
  - Require status checks to pass: `quality`
  - Require branches to be up to date before merging
  - Do not allow bypassing the above via administrative push

## 4. Latihan 3 — Codecov

### Perintah

```bash
pytest --cov=src --cov-report=xml --cov-fail-under=80
```

### Catatan

- Saat fungsi `kurang` ditambahkan tanpa test, coverage turun.
- Repo perlu didaftarkan ke Codecov, lalu tambahkan secret `CODECOV_TOKEN` di GitHub.

## 5. Tugas Akhir

### Perintah

```bash
ruff check .
black --check .
pytest --cov=src --cov-report=term-missing --cov-fail-under=80
```

### Hasil lokal

```text
Required test coverage of 80% reached. Total coverage: 100.00%
```

### Verifikasi

- Branch `tugas-akhir` siap dijadikan PR yang lulus pipeline.
- Push langsung ke `main` harusnya ditolak karena branch protection.
