"""Create consistent, testable project skeletons from the portfolio factory."""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent
CONFIG_PATH = ROOT / "factory-config.json"
MANIFEST_PATH = ROOT / "templates" / "manifest.json"


class FactoryError(Exception):
    """Expected project-factory failure."""


def load_json(path: Path) -> dict[str, Any]:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise FactoryError(f"Cannot read configuration {path}: {exc}") from exc


def load_config() -> dict[str, Any]:
    return load_json(CONFIG_PATH)


def load_manifest() -> dict[str, Any]:
    return load_json(MANIFEST_PATH)


def list_templates() -> list[dict[str, str]]:
    return sorted(load_manifest()["templates"], key=lambda item: item["id"])


def validate_slug(value: str) -> str:
    slug = value.strip().lower()
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        raise FactoryError(
            "Project name must be a lowercase slug: letters, numbers and single hyphens only."
        )
    return slug


def render_text(text: str, values: dict[str, str]) -> str:
    for key, value in values.items():
        text = text.replace("{{" + key + "}}", value)
    return text


def copy_scaffold(source: Path, destination: Path, values: dict[str, str]) -> None:
    for item in sorted(source.rglob("*")):
        relative_path = render_text(item.relative_to(source).as_posix(), values)
        target = destination / Path(relative_path)
        if item.is_dir():
            target.mkdir(parents=True, exist_ok=True)
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        try:
            content = item.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            shutil.copy2(item, target)
            continue
        target.write_text(render_text(content, values), encoding="utf-8", newline="\n")


def generate_project(
    template_id: str,
    name: str,
    description: str,
    output: Path,
    author: str | None = None,
    year: int | None = None,
) -> Path:
    slug = validate_slug(name)
    manifest = load_manifest()
    known = {item["id"]: item for item in manifest["templates"]}
    if template_id not in known:
        choices = ", ".join(sorted(known))
        raise FactoryError(f"Unknown template '{template_id}'. Available templates: {choices}")

    config = load_config()
    template_dir = ROOT / known[template_id]["path"]
    common_dir = ROOT / manifest["shared_path"]
    if not template_dir.is_dir() or not common_dir.is_dir():
        raise FactoryError(f"Template files are missing for '{template_id}'.")

    destination = output.expanduser().resolve()
    if destination == ROOT or ROOT in destination.parents:
        raise FactoryError("Choose an output directory outside the project-factory repository.")
    if destination.exists() and any(destination.iterdir()):
        raise FactoryError(f"Output directory is not empty: {destination}")

    values = {
        "project_slug": slug,
        "project_title": " ".join(part.capitalize() for part in slug.split("-")),
        "package_name": slug.replace("-", "_"),
        "description": description.strip() or f"{slug} project",
        "author": author or config.get("default_author", "Project Author"),
        "year": str(year or date.today().year),
        "license": config.get("default_license", "MIT"),
        "github_owner": config.get("default_owner", ""),
    }

    destination.mkdir(parents=True, exist_ok=True)
    copy_scaffold(common_dir, destination, values)
    copy_scaffold(template_dir, destination, values)
    metadata = {
        "factory": "blvxx-portfolio-project-factory",
        "factory_version": manifest.get("version", "1.0.0"),
        "template": template_id,
        "name": slug,
        "description": values["description"],
        "generated_year": values["year"],
    }
    (destination / "PROJECT_FACTORY.json").write_text(
        json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return destination


def run_checked(command: list[str], cwd: Path) -> str:
    result = subprocess.run(command, cwd=cwd, text=True, capture_output=True, check=False)
    if result.returncode:
        detail = result.stderr.strip() or result.stdout.strip() or "no command output"
        raise FactoryError(f"Command failed ({' '.join(command)}): {detail}")
    return result.stdout.strip()


def initialize_git(destination: Path) -> None:
    if not shutil.which("git"):
        raise FactoryError("Git was not found. Install Git or omit --git/--create-github.")
    run_checked(["git", "init", "-b", "main"], destination)
    run_checked(["git", "add", "--all"], destination)
    run_checked(["git", "commit", "-m", "chore: bootstrap project"], destination)


def create_github_repository(destination: Path, slug: str, description: str, visibility: str) -> str:
    if not shutil.which("gh"):
        raise FactoryError("GitHub CLI 'gh' was not found. Install it or omit --create-github.")
    owner = load_config().get("default_owner", "blvxx")
    run_checked(["gh", "auth", "status"], destination)
    command = [
        "gh", "repo", "create", f"{owner}/{slug}",
        f"--{visibility}",
        "--source", str(destination),
        "--remote", "origin",
        "--push",
        "--description", description,
    ]
    return run_checked(command, destination)


def command_list(_: argparse.Namespace) -> int:
    for item in list_templates():
        print(f"{item['id']:<18} {item['description']}")
    return 0


def ask_yes_no(question: str, default: bool = False) -> bool:
    suffix = "Y/n" if default else "y/N"
    answer = input(f"{question} [{suffix}]: ").strip().lower()
    if not answer:
        return default
    if answer in {"y", "yes", "д", "да"}:
        return True
    if answer in {"n", "no", "н", "нет"}:
        return False
    raise FactoryError("Please answer yes or no (y/n).")


def command_wizard(_: argparse.Namespace) -> int:
    templates = list_templates()
    print("\nBLVXX PROJECT FACTORY")
    print("=====================")
    print("Choose a starter template:")
    for index, item in enumerate(templates, start=1):
        print(f"  {index}. {item['id']:<18} {item['description']}")

    selection = input("Template number or ID: ").strip()
    if selection.isdigit():
        index = int(selection)
        if index < 1 or index > len(templates):
            raise FactoryError("Template number is out of range.")
        template_id = templates[index - 1]["id"]
    else:
        template_id = selection

    slug = validate_slug(input("Project name (lowercase, use hyphens): "))
    description = input("Short description (optional): ").strip()
    default_output = Path.cwd().parent / slug
    output_text = input(f"Output directory [{default_output}]: ").strip()
    output = Path(output_text).expanduser() if output_text else default_output

    initialize = ask_yes_no("Initialize a local Git repository?", default=False)
    create_remote = ask_yes_no("Create a GitHub repository and push main?", default=False)
    visibility = "public"
    if create_remote:
        visibility_text = input("GitHub visibility (public/private) [public]: ").strip().lower()
        visibility = visibility_text or "public"
        if visibility not in {"public", "private"}:
            raise FactoryError("Visibility must be 'public' or 'private'.")
        if not shutil.which("gh"):
            raise FactoryError("GitHub CLI 'gh' was not found. Install it before creating a remote.")
        run_checked(["gh", "auth", "status"], ROOT)

    destination = generate_project(
        template_id=template_id,
        name=slug,
        description=description,
        output=output,
    )
    if initialize or create_remote:
        initialize_git(destination)
    if create_remote:
        result = create_github_repository(destination, slug, description, visibility)
        if result:
            print(result)
        owner = load_config().get("default_owner", "blvxx")
        print(f"GitHub repository: https://github.com/{owner}/{slug}")

    print(f"\nProject created: {destination}")
    if not initialize and not create_remote:
        print("No Git repository or remote was created.")
    return 0


def command_new(args: argparse.Namespace) -> int:
    slug = validate_slug(args.name)
    output = args.output or (Path.cwd().parent / slug)
    description = args.description or f"{' '.join(p.capitalize() for p in slug.split('-'))} project"
    destination = generate_project(
        template_id=args.template,
        name=slug,
        description=description,
        output=output,
        author=args.author,
    )
    if args.git or args.create_github:
        initialize_git(destination)
    if args.create_github:
        result = create_github_repository(destination, slug, description, args.visibility)
        if result:
            print(result)
        owner = load_config().get("default_owner", "blvxx")
        print(f"GitHub repository: https://github.com/{owner}/{slug}")
    print(f"Project created: {destination}")
    if not args.git and not args.create_github:
        print("Next: install dependencies and run the test command documented in README.md.")
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Generate a ready-to-work project from the blvxx engineering templates."
    )
    subparsers = parser.add_subparsers(dest="command", required=True)
    list_parser = subparsers.add_parser("list", help="List available starter templates.")
    list_parser.set_defaults(handler=command_list)

    wizard_parser = subparsers.add_parser("wizard", help="Interactively create a project.")
    wizard_parser.set_defaults(handler=command_wizard)

    new_parser = subparsers.add_parser("new", help="Generate a new project.")
    new_parser.add_argument("--template", required=True, help="Template ID from 'list'.")
    new_parser.add_argument("--name", required=True, help="Lowercase project slug, e.g. stock-api.")
    new_parser.add_argument("--description", default="", help="One-line project description.")
    new_parser.add_argument("--output", type=Path, help="Target directory; defaults to ../<name>.")
    new_parser.add_argument("--author", help="Author shown in the generated project.")
    new_parser.add_argument("--git", action="store_true", help="Initialize Git and create the first main commit.")
    new_parser.add_argument("--create-github", action="store_true", help="Create a remote repository with gh CLI and push main.")
    new_parser.add_argument("--visibility", choices=("public", "private"), default="public")
    new_parser.set_defaults(handler=command_new)
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        return args.handler(args)
    except (FactoryError, OSError, EOFError, subprocess.SubprocessError) as exc:
        print(f"Project factory error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
