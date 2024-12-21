import { testBlock } from "create-testers";
import { describe, expect, test } from "vitest";

import { blockReleaseIt } from "./blockReleaseIt.js";
import { optionsBase } from "./options.fakes.js";

describe("blockReleaseIt", () => {
	test("creates a .release-it.json with the expected release settings", () => {
		const creation = testBlock(blockReleaseIt, {
			options: optionsBase,
		});

		const releaseIt = JSON.parse(
			creation.files[".release-it.json"] as string,
		) as {
			git: { commitMessage: string; requireCommits: boolean };
			github: {
				autoGenerate: boolean;
				release: boolean;
				releaseName: string;
			};
			npm: { publishArgs: string[] };
			plugins: {
				"@release-it/conventional-changelog": {
					infile: string;
					preset: string;
				};
			};
		};

		expect(releaseIt.git).toEqual({
			commitMessage: "chore: release v${version}",
			requireCommits: true,
		});
		expect(releaseIt.github).toEqual({
			autoGenerate: true,
			release: true,
			releaseName: "v${version}",
		});
		expect(releaseIt.npm).toEqual({
			publishArgs: ["--access public", "--provenance"],
		});
		expect(releaseIt.plugins).toEqual({
			"@release-it/conventional-changelog": {
				infile: "CHANGELOG.md",
				preset: "angular",
			},
		});
	});
});
