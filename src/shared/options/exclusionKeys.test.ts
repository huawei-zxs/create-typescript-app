import { describe, expect, it } from "vitest";

import { exclusionKeys } from "./exclusionKeys.js";

describe("exclusionKeys", () => {
	it("registers every exclusion option from the Options type", () => {
		expect(exclusionKeys).toEqual(
			expect.arrayContaining([
				"excludeAllContributors",
				"excludeBuild",
				"excludeCompliance",
				"excludeLintESLint",
				"excludeLintJSDoc",
				"excludeLintJson",
				"excludeLintKnip",
				"excludeLintMd",
				"excludeLintPackageJson",
				"excludeLintPackages",
				"excludeLintPerfectionist",
				"excludeLintRegex",
				"excludeLintSpelling",
				"excludeLintStrict",
				"excludeLintStylistic",
				"excludeLintYml",
				"excludeReleases",
				"excludeRenovate",
				"excludeTemplatedBy",
				"excludeTests",
			]),
		);
	});
});
