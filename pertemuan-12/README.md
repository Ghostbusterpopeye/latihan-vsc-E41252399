# Pertemuan 12 — Latihan CI/CD

## Cara menjalankan lint dan test secara lokal

```bash
pip install -r requirements.txt
ruff check .
black --check .
pytest --cov=. --cov-report=term-missing --cov-fail-under=80
```

## Ringkasan pipeline CI

Pipeline GitHub Actions menjalankan:
- `ruff check .`
- `black --check .`
- `pytest --cov=. --cov-fail-under=80`
- upload `coverage.xml` ke Codecov

## Threshold coverage

- Minimal threshold coverage yang ditetapkan: `80%`.

## Struktur file

```text
pertemuan-12/
├── .github/workflows/ci.yml
├── .pre-commit-config.yaml
├── .gitignore
├── README.md
├── pyproject.toml
├── requirements.txt
├── src/main.py
└── test_main.py
```

## Checklist

- [ ] Pre-commit hook aktif
- [ ] Ruff dan Black berfungsi
- [ ] Branch protection aktif
- [ ] Codecov terhubung
- [ ] Branch `fitur-rusak` ditolak
- [ ] Branch `tugas-akhir` lulus
