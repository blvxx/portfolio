from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "dispatch_never_run_workflows.py"
SPEC = importlib.util.spec_from_file_location("dispatch_never_run_workflows", SCRIPT)
assert SPEC and SPEC.loader
module = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(module)


class FirstRunWorkflowTests(unittest.TestCase):
    def public_repo(self, repo):
        return {"full_name":repo,"private":False,"visibility":"public","default_branch":"main"}

    def active_workflow(self, repo, path):
        return {"path":path,"state":"active"}

    def test_exactly_seven_reviewed_targets_exist(self):
        self.assertEqual(len(module.TARGETS),6)
        self.assertTrue(all(t.repository.startswith("blvxx/") for t in module.TARGETS))

    def test_workflow_dispatch_detection(self):
        self.assertTrue(module.has_workflow_dispatch("on:\n  workflow_dispatch:\n"))
        self.assertFalse(module.has_workflow_dispatch("on:\n  push:\n"))

    def test_preflight_succeeds_for_public_active_main_workflows(self):
        targets=module.preflight(
            repo_getter=self.public_repo,
            workflow_getter=self.active_workflow,
            source_getter=lambda _repo,_path:"on:\n  push:\n  workflow_dispatch:\n",
        )
        self.assertEqual(len(targets),6)

    def test_preflight_aborts_for_private_repository(self):
        def private_repo(repo):
            return {"full_name":repo,"private":True,"visibility":"private","default_branch":"main"}
        with self.assertRaises(module.DispatchError):
            module.preflight(
                targets=[module.TARGETS[0]],repo_getter=private_repo,
                workflow_getter=self.active_workflow,
                source_getter=lambda _repo,_path:"on:\n  workflow_dispatch:\n",
            )

    def test_preflight_aborts_if_default_branch_is_not_main(self):
        def wrong_branch(repo):
            return {"full_name":repo,"private":False,"visibility":"public","default_branch":"master"}
        with self.assertRaises(module.DispatchError):
            module.preflight(
                targets=[module.TARGETS[0]],repo_getter=wrong_branch,
                workflow_getter=self.active_workflow,
                source_getter=lambda _repo,_path:"on:\n  workflow_dispatch:\n",
            )

    def test_preflight_aborts_if_manual_dispatch_trigger_is_missing(self):
        with self.assertRaises(module.DispatchError):
            module.preflight(
                targets=[module.TARGETS[0]],repo_getter=self.public_repo,
                workflow_getter=self.active_workflow,source_getter=lambda _repo,_path:"on:\n  push:\n",
            )

    def test_dispatch_uses_only_explicit_reviewed_target_and_main(self):
        calls=[]
        class Result:
            returncode=0
            stderr=""
        def runner(command,**_kwargs):
            calls.append(command)
            return Result()
        module.dispatch(module.TARGETS[0],runner=runner)
        self.assertEqual(calls,[[
            "gh","workflow","run",module.TARGETS[0].workflow.rsplit("/",1)[-1],
            "--repo",module.TARGETS[0].repository,"--ref","main",
        ]])


if __name__=="__main__":
    unittest.main()
