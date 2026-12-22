from __future__ import annotations

import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "sync_repository_metadata.py"
SPEC = importlib.util.spec_from_file_location("sync_repository_metadata", SCRIPT)
assert SPEC and SPEC.loader
module = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(module)


class RepositoryMetadataTests(unittest.TestCase):
    def entry(self):
        return {
            "repository": "blvxx/example",
            "github_metadata": {
                "description": "A concise project description.",
                "homepage": "https://example.com/",
                "topics": ["python", "testing", "portfolio"],
            },
        }

    def test_payload_contains_only_the_three_supported_fields(self):
        self.assertEqual(
            module.metadata_payload(self.entry()),
            {
                "description": "A concise project description.",
                "homepage": "https://example.com/",
                "topics": ["python", "testing", "portfolio"],
            },
        )

    def test_description_limit_is_enforced(self):
        entry = self.entry()
        entry["github_metadata"]["description"] = "x" * 351
        with self.assertRaises(module.MetadataSyncError):
            module.metadata_payload(entry)

    def test_homepage_must_use_https_or_empty_string(self):
        entry = self.entry()
        entry["github_metadata"]["homepage"] = "http://example.com/"
        with self.assertRaises(module.MetadataSyncError):
            module.metadata_payload(entry)

    def test_empty_homepage_is_valid_for_local_only_projects(self):
        entry = self.entry()
        entry["github_metadata"]["homepage"] = ""
        self.assertEqual(module.metadata_payload(entry)["homepage"], "")

    def test_topic_names_must_be_unique_lowercase_slugs(self):
        entry = self.entry()
        entry["github_metadata"]["topics"] = ["Python", "python"]
        with self.assertRaises(module.MetadataSyncError):
            module.metadata_payload(entry)

    def test_topic_count_cannot_exceed_twenty(self):
        entry = self.entry()
        entry["github_metadata"]["topics"] = [f"topic-{n}" for n in range(21)]
        with self.assertRaises(module.MetadataSyncError):
            module.metadata_payload(entry)

    def test_preflight_aborts_if_any_repository_is_not_public(self):
        entry = self.entry()
        registry = {"repositories": [entry]}
        def fetcher(repo):
            return {
                "full_name": repo,
                "private": True,
                "visibility": "private",
                "default_branch": "main",
            }
        with self.assertRaises(module.MetadataSyncError):
            module.preflight(registry, fetcher=fetcher)

    def test_preflight_requires_main_as_default_branch(self):
        registry = {"repositories": [self.entry()]}
        def fetcher(repo):
            return {
                "full_name": repo,
                "private": False,
                "visibility": "public",
                "default_branch": "master",
            }
        with self.assertRaises(module.MetadataSyncError):
            module.preflight(registry, fetcher=fetcher)

    def test_patch_and_verify_checks_the_read_back(self):
        desired = module.metadata_payload(self.entry())
        calls = []
        def patcher(command, input_text):
            calls.append((command, json.loads(input_text)))
            return {}
        def fetcher(repo):
            return {
                "description": desired["description"],
                "homepage": desired["homepage"],
                "topics": desired["topics"],
            }
        module.patch_and_verify("blvxx/example", desired, patcher=patcher, fetcher=fetcher)
        self.assertEqual(len(calls), 2)
        self.assertEqual(calls[0][0][3], "PATCH")
        self.assertEqual(calls[0][1], {
            "description": desired["description"],
            "homepage": desired["homepage"],
        })
        self.assertEqual(calls[1][0][3], "PUT")
        self.assertEqual(calls[1][0][4], "repos/blvxx/example/topics")
        self.assertEqual(calls[1][1], {"names": desired["topics"]})

    def test_patch_verification_fails_when_github_returns_other_values(self):
        desired = module.metadata_payload(self.entry())
        def patcher(command, input_text):
            return {}
        def fetcher(repo):
            return {"description": "old", "homepage": "", "topics": []}
        with self.assertRaises(module.MetadataSyncError):
            module.patch_and_verify("blvxx/example", desired, patcher=patcher, fetcher=fetcher)

    def test_registry_loader_requires_the_exact_public_allowlist(self):
        registry = {
            "owner": "blvxx",
            "schema_version": 2,
            "repositories": [
                {
                    "repository": name,
                    "github_metadata": {
                        "description": "A project description.",
                        "homepage": "",
                        "topics": ["python", "portfolio"],
                    },
                }
                for name in sorted(module.EXPECTED_PUBLIC_REPOSITORIES)
            ],
        }
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "registry.json"
            path.write_text(json.dumps(registry), encoding="utf-8")
            self.assertEqual(len(module.load_registry(path)["repositories"]), 13)
            registry["repositories"].append(
                {
                    "repository": "blvxx/not-reviewed",
                    "github_metadata": {
                        "description": "Unexpected repository.",
                        "homepage": "",
                        "topics": ["python"],
                    },
                }
            )
            path.write_text(json.dumps(registry), encoding="utf-8")
            with self.assertRaises(module.MetadataSyncError):
                module.load_registry(path)


if __name__ == "__main__":
    unittest.main()
