import { testBlock } from "create-testers";
import { describe, expect, test } from "vitest";

import { blockKnip } from "./blockKnip.js";
import { optionsBase } from "./options.fakes.js";
import { getPackageDependency } from "./packageData.js";

describe("blockKnip", () => {
	test("without addons", () => {
		const creation = testBlock(blockKnip, {
			options: optionsBase,
		});

		expect(JSON.parse(creation.files["knip.json"])).toEqual({
			$schema: `https://unpkg.com/knip@${getPackageDependency("knip")}/schema.json`,
			entry: ["src/index.ts!"],
			ignoreExportsUsedInFile: {
				interface: true,
				type: true,
			},
			project: ["src/**/*.ts!"],
		});
	});
});
