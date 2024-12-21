import { testBlock } from "create-testers";
import { describe, expect, test } from "vitest";

import { blockReleaseIt } from "./blockReleaseIt.js";
import { optionsBase } from "./options.fakes.js";

describe("blockReleaseIt", () => {
	test("without addons or mode", () => {
		const creation = testBlock(blockReleaseIt, {
			options: optionsBase,
		});

		const releaseItJson = creation.files?.[".release-it.json"];

		expect(JSON.parse(releaseItJson as string)).toEqual({
			git: {
				commitMessage: "chore: release v${version}",
				requireCommits: true,
			},
			github: {
				autoGenerate: true,
				release: true,
				releaseName: "v${version}",
			},
			npm: {
				publishArgs: ["--access public", "--provenance"],
			},
			plugins: {
				"@release-it/conventional-changelog": {
					infile: "CHANGELOG.md",
					preset: "angular",
				},
			},
		});
	});
});
