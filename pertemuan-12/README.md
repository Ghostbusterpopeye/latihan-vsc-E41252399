# Pertemuan 12 — Latihan CI/CD

## Cara menjalankan lint dan test secara lokal

```bash
pip install -r requirements.txt
pre-commit install
ruff check .
black --check .
pytest --cov=src --cov-report=term-missing --cov-fail-under=80
```

## Ringkasan pipeline CI

Pipeline GitHub Actions (`.github/workflows/ci.yml`) menjalankan:

- setup Python 3.11
- instal dependensi dari `requirements.txt`
- `ruff check .`
- `black --check .`
- `pytest --cov=src --cov-report=xml --cov-fail-under=80`
- upload `coverage.xml` ke Codecov

## Threshold coverage

- Minimal threshold coverage yang ditetapkan: `80%`.

## Struktur file

```text
pertemuan-12/
├── .github/workflows/ci.yml
├── .coveragerc
├── .pre-commit-config.yaml
├── .gitignore
├── OUTPUT.md
├── README.md
├── main.py
├── pyproject.toml
├── requirements.txt
├── src/main.py
└── test_main.py
```

## Branch

- `main`
- `fitur-rusak`: format Black dipecah, PR harusnya gagal
- `tugas-akhir`: final state dengan test lengkap dan coverage gate 80%

## Checklist

- [ ] Pre-commit hook aktif
- [ ] Ruff dan Black berfungsi
- [ ] Branch protection aktif
- [ ] Codecov terhubung
- [ ] Branch `fitur-rusak` ditolak
- [ ] Branch `tugas-akhir` lulus
