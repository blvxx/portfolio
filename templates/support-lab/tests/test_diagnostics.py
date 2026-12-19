from {{package_name}}.diagnostics import collect_diagnostics


def test_diagnostics_returns_safe_non_empty_fields() -> None:
    result = collect_diagnostics()
    assert {"python", "system", "release", "architecture"} == set(result)
    assert all(isinstance(value, str) and value for value in result.values())
