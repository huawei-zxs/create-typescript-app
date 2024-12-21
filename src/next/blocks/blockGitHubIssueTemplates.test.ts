import { testBlock } from "create-testers";
import type { CreatedFiles } from "create";
import { describe, expect, test } from "vitest";

import { blockGitHubIssueTemplates } from "./blockGitHubIssueTemplates.js";
import { optionsBase } from "./options.fakes.js";

describe("blockGitHubIssueTemplates", () => {
	test("creates the bug report issue template with labels", () => {
		const creation = testBlock(blockGitHubIssueTemplates, {
			options: optionsBase,
		});

		const dotGitHub = creation.files?.[".github"] as CreatedFiles | undefined;
		const issueTemplates = dotGitHub?.ISSUE_TEMPLATE as
			| CreatedFiles
			| undefined;
		const bugTemplate = issueTemplates?.["01-bug.yml"] as string | undefined;

		expect(bugTemplate).toBeDefined();
		expect(bugTemplate).toContain('labels:\n  - "type: bug"');
	});
});
