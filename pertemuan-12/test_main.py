from src.main import kurang, tambah


def test_tambah():
    assert tambah(2, 3) == 5


def test_kurang():
    assert kurang(5, 3) == 2
