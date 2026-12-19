"""Deterministic CSV source inspection for {{project_title}}."""

import csv
import sys
from pathlib import Path


def summarize_csv(path: Path) -> dict[str, object]:
    with path.open("r", encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames is None:
            raise ValueError("CSV file must contain a header row.")
        row_count = sum(1 for _ in reader)
    return {"rows": row_count, "columns": list(reader.fieldnames)}


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python -m {{package_name}}.pipeline <input.csv>", file=sys.stderr)
        return 2
    try:
        result = summarize_csv(Path(sys.argv[1]))
    except (OSError, UnicodeError, csv.Error, ValueError) as exc:
        print(f"Input error: {exc}", file=sys.stderr)
        return 1
    print(f"Rows: {result['rows']}")
    print(f"Columns: {', '.join(result['columns'])}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
