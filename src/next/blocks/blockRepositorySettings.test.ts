import { testBlock } from "create-testers";
import { describe, expect, it, vi } from "vitest";

import { blockRepositorySettings } from "./blockRepositorySettings.js";
import { optionsBase } from "./options.fakes.js";

describe("blockRepositorySettings", () => {
	it("updates the repository to use main as the default branch", async () => {
		const creation = testBlock(blockRepositorySettings, {
			options: optionsBase,
		});
		const update = vi.fn();

		await creation.requests?.[0].send({
			octokit: { rest: { repos: { update } } },
		} as never);

		expect(update).toHaveBeenCalledWith({
			allow_auto_merge: true,
			allow_rebase_merge: false,
			allow_squash_merge: true,
			default_branch: "main",
			delete_branch_on_merge: true,
			description: "Test description",
			has_wiki: false,
			owner: "test-owner",
			repo: "test-repository",
			security_and_analysis: {
				secret_scanning: {
					status: "enabled",
				},
				secret_scanning_push_protection: {
					status: "enabled",
				},
			},
			squash_merge_commit_message: "PR_BODY",
			squash_merge_commit_title: "PR_TITLE",
		});
	});
});
