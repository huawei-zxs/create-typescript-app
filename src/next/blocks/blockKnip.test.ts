import { testBlock } from "create-testers";
import { describe, expect, test } from "vitest";

import { blockKnip } from "./blockKnip.js";
import { optionsBase } from "./options.fakes.js";

describe("blockKnip", () => {
	test("generates knip.json with ignoreExportsUsedInFile enabled for interface and type exports", () => {
		const creation = testBlock(blockKnip, { options: optionsBase });

		const knipJson = creation.files?.["knip.json"];

		expect(JSON.parse(knipJson as string)).toEqual({
			$schema: "https://unpkg.com/knip@5.41.0/schema.json",
			entry: ["src/index.ts!"],
			ignoreExportsUsedInFile: {
				interface: true,
				type: true,
			},
			project: ["src/**/*.ts!"],
		});
	});
});
