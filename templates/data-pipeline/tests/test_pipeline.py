import pytest

from {{package_name}}.pipeline import summarize_csv


def test_summarize_csv(tmp_path) -> None:
    source = tmp_path / "input.csv"
    source.write_text("sku,qty\nA-1,5\nB-2,8\n", encoding="utf-8")
    assert summarize_csv(source) == {"rows": 2, "columns": ["sku", "qty"]}


def test_rejects_csv_without_header(tmp_path) -> None:
    source = tmp_path / "empty.csv"
    source.write_text("", encoding="utf-8")
    with pytest.raises(ValueError, match="header"):
        summarize_csv(source)
