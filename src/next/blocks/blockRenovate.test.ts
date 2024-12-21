import { testBlock } from "create-testers";
import { describe, expect, test } from "vitest";

import { blockRenovate } from "./blockRenovate.js";
import { optionsBase } from "./options.fakes.js";

describe("blockRenovate", () => {
	test("without addons", () => {
		const creation = testBlock(blockRenovate, {
			options: optionsBase,
		});

		expect(JSON.parse(creation.files[".github"]["renovate.json"])).toEqual({
			$schema: "https://docs.renovatebot.com/renovate-schema.json",
			automerge: true,
			extends: ["config:best-practices", "replacements:all"],
			ignoreDeps: ["codecov/codecov-action"],
			labels: ["dependencies"],
			minimumReleaseAge: "7 days",
			patch: { enabled: false },
			postUpdateOptions: ["pnpmDedupe"],
		});
	});
});
