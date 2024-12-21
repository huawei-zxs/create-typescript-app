import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

import { blockKnip } from "./blockKnip.js";

const require = createRequire(import.meta.url);

const packageData = require("../../../package.json") as {
	devDependencies: Record<string, string>;
};

describe("blockKnip", () => {
	it("references the installed Knip version in the generated knip.json schema URL", () => {
		const creation = blockKnip.produce();

		expect(JSON.parse(creation.files["knip.json"])).toEqual({
			$schema: `https://unpkg.com/knip@${packageData.devDependencies.knip}/schema.json`,
			entry: ["src/index.ts!"],
			ignoreExportsUsedInFile: {
				interface: true,
				type: true,
			},
			project: ["src/**/*.ts!"],
		});
	});
});
