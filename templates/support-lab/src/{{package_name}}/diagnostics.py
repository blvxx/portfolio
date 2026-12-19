"""Safe local environment diagnostics for {{project_title}}."""

import platform


def collect_diagnostics() -> dict[str, str]:
    return {
        "python": platform.python_version(),
        "system": platform.system(),
        "release": platform.release(),
        "architecture": platform.machine(),
    }


def main() -> int:
    print("Environment diagnostics (read-only)")
    for key, value in collect_diagnostics().items():
        print(f"{key}: {value}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
