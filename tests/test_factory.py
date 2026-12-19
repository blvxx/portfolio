from __future__ import annotations

import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

import factory


class ProjectFactoryTests(unittest.TestCase):
    def test_interactive_wizard_creates_a_local_project(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            destination = Path(temp_dir) / "wizard-project"
            answers = iter(
                [
                    "python-package",
                    "wizard-demo",
                    "Generated through the wizard",
                    str(destination),
                    "n",
                    "n",
                ]
            )
            with patch("builtins.input", side_effect=lambda _: next(answers)), redirect_stdout(
                io.StringIO()
            ):
                result = factory.main(["wizard"])
            self.assertEqual(result, 0)
            self.assertTrue((destination / "README.md").is_file())
            self.assertTrue((destination / "src" / "wizard_demo").is_dir())
            self.assertFalse((destination / ".git").exists())

    def test_manifest_contains_six_distinct_templates(self) -> None:
        templates = factory.list_templates()
        self.assertEqual(len(templates), 6)
        self.assertEqual(len({item["id"] for item in templates}), 6)

    def test_generate_project_renders_all_templates(self) -> None:
        template_ids = [
            "python-package",
            "fastapi-service",
            "data-pipeline",
            "playwright-e2e",
            "static-web",
            "support-lab",
        ]
        for template_id in template_ids:
            with self.subTest(template_id=template_id), tempfile.TemporaryDirectory() as temp_dir:
                output = factory.generate_project(
                    template_id=template_id,
                    name="demo-project",
                    description="A generated test project",
                    output=Path(temp_dir) / "demo-project",
                    author="Test Author",
                    year=2026,
                )
                self.assertTrue((output / "README.md").is_file())
                self.assertTrue((output / "AGENTS.md").is_file())
                self.assertTrue((output / "LICENSE").is_file())
                self.assertTrue(
                    (output / ".github" / "ISSUE_TEMPLATE" / "bug_report.yml").is_file()
                )
                metadata = json.loads(
                    (output / "PROJECT_FACTORY.json").read_text(encoding="utf-8")
                )
                self.assertEqual(metadata["template"], template_id)
                self.assertEqual(metadata["name"], "demo-project")
                if template_id in {
                    "python-package",
                    "fastapi-service",
                    "data-pipeline",
                    "support-lab",
                }:
                    package_dir = output / "src" / "demo_project"
                    self.assertTrue(package_dir.is_dir())
                    self.assertTrue(any(package_dir.glob("*.py")))
                    self.assertFalse((output / "src" / "{{package_name}}").exists())
                text_files = [path for path in output.rglob("*") if path.is_file()]
                rendered = "\n".join(
                    path.read_text(encoding="utf-8") for path in text_files
                )
                self.assertNotIn("{{project_slug}}", rendered)
                self.assertNotIn("{{package_name}}", rendered)
                self.assertIn("A generated test project", rendered)
                self.assertIn("Test Author", (output / "LICENSE").read_text(encoding="utf-8"))

    def test_rejects_unknown_template(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir, self.assertRaisesRegex(
            factory.FactoryError, "Unknown template"
        ):
            factory.generate_project(
                "not-a-template", "demo-project", "desc", Path(temp_dir) / "demo"
            )

    def test_rejects_invalid_project_slug(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir, self.assertRaisesRegex(
            factory.FactoryError, "lowercase slug"
        ):
            factory.generate_project(
                "python-package", "Bad Project!", "desc", Path(temp_dir) / "bad"
            )

    def test_does_not_overwrite_non_empty_output(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            output = Path(temp_dir) / "existing"
            output.mkdir()
            (output / "keep.txt").write_text("keep", encoding="utf-8")
            with self.assertRaisesRegex(factory.FactoryError, "not empty"):
                factory.generate_project(
                    "python-package", "existing-project", "desc", output
                )
            self.assertEqual((output / "keep.txt").read_text(encoding="utf-8"), "keep")

    def test_rejects_output_inside_factory_repository(self) -> None:
        with self.assertRaisesRegex(factory.FactoryError, "outside"):
            factory.generate_project(
                "python-package",
                "demo-project",
                "desc",
                factory.ROOT / "generated",
            )


if __name__ == "__main__":
    unittest.main()
