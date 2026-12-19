from __future__ import annotations

import json
from pathlib import Path

import pytest

import factory


def test_manifest_contains_six_distinct_templates() -> None:
    templates = factory.list_templates()
    assert len(templates) == 6
    assert len({item["id"] for item in templates}) == 6


@pytest.mark.parametrize(
    "template_id",
    ["python-package", "fastapi-service", "data-pipeline", "playwright-e2e", "static-web", "support-lab"],
)
def test_generate_project_renders_common_and_template_files(
    tmp_path: Path, template_id: str
) -> None:
    output = factory.generate_project(
        template_id=template_id,
        name="demo-project",
        description="A generated test project",
        output=tmp_path / "demo-project",
        author="Test Author",
        year=2026,
    )
    assert (output / "README.md").is_file()
    assert (output / "AGENTS.md").is_file()
    assert (output / ".github" / "ISSUE_TEMPLATE" / "bug_report.yml").is_file()
    metadata = json.loads((output / "PROJECT_FACTORY.json").read_text(encoding="utf-8"))
    assert metadata["template"] == template_id
    assert metadata["name"] == "demo-project"
    text_files = [path for path in output.rglob("*") if path.is_file()]
    rendered = "\n".join(path.read_text(encoding="utf-8") for path in text_files)
    assert "{{project_slug}}" not in rendered
    assert "{{package_name}}" not in rendered
    assert "A generated test project" in rendered


def test_rejects_invalid_project_slug(tmp_path: Path) -> None:
    with pytest.raises(factory.FactoryError, match="lowercase slug"):
        factory.generate_project("python-package", "Bad Project!", "desc", tmp_path / "bad")


def test_does_not_overwrite_non_empty_output(tmp_path: Path) -> None:
    output = tmp_path / "existing"
    output.mkdir()
    (output / "keep.txt").write_text("keep", encoding="utf-8")
    with pytest.raises(factory.FactoryError, match="not empty"):
        factory.generate_project("python-package", "existing-project", "desc", output)
    assert (output / "keep.txt").read_text(encoding="utf-8") == "keep"


def test_rejects_output_inside_factory_repository() -> None:
    with pytest.raises(factory.FactoryError, match="outside"):
        factory.generate_project("python-package", "demo-project", "desc", factory.ROOT / "generated")
