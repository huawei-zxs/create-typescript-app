import { testBlock } from "create-testers";
import { Octokit } from "octokit";
import { describe, expect, test, vi } from "vitest";

import { blockRepositoryBranchRuleset } from "./blockRepositoryBranchRuleset.js";
import { optionsBase } from "./options.fakes.js";

describe("blockRepositoryBranchRuleset", () => {
	test("without addons", () => {
		const creation = testBlock(blockRepositoryBranchRuleset, {
			options: optionsBase,
		});

		expect(creation).toMatchInlineSnapshot(`
			{
			  "requests": [
			    {
			      "id": "branch-ruleset",
			      "send": [Function],
			    },
			  ],
			}
		`);
	});

	// TODO for improving the "requests" snapshots:
	// https://github.com/JoshuaKGoldberg/create/issues/65

	test("with addons", () => {
		const creation = testBlock(blockRepositoryBranchRuleset, {
			addons: {
				requiredStatusChecks: ["build", "test"],
			},
			options: optionsBase,
		});

		expect(creation).toMatchInlineSnapshot(`
			{
			  "requests": [
			    {
			      "id": "branch-ruleset",
			      "send": [Function],
			    },
			  ],
			}
		`);
	});

	test("posts required status checks to the ruleset API", async () => {
		const creation = testBlock(blockRepositoryBranchRuleset, {
			addons: {
				requiredStatusChecks: ["build", "test"],
			},
			options: optionsBase,
		});

		const request = vi.fn().mockResolvedValue({ status: 200 });
		await creation.requests?.[0].send({
			fetch: vi.fn() as unknown as typeof fetch,
			octokit: { request } as unknown as Octokit,
		});

		expect(request).toHaveBeenCalledWith(
			"POST /repos/{owner}/{repo}/rulesets",
			expect.objectContaining({
				rules: expect.arrayContaining([
					expect.objectContaining({
						parameters: expect.objectContaining({
							required_status_checks: [
								{ context: "build" },
								{ context: "test" },
							],
							strict_required_status_checks_policy: false,
						}),
						type: "required_status_checks",
					}),
				]),
			}),
		);
	});
});
