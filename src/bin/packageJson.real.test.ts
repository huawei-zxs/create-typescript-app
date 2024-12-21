import * as fs from "node:fs/promises";
import { describe, expect, it } from "vitest";

import { getVersionFromPackageJson } from "./packageJson.js";

describe("getVersionFromPackageJson (real file read)", () => {
	it("reads the version from the repository's package.json", async () => {
		const packageJson = JSON.parse(
			(
				await fs.readFile(new URL("../../package.json", import.meta.url))
			).toString(),
		) as { version: string };

		await expect(getVersionFromPackageJson()).resolves.toBe(
			packageJson.version,
		);
	});
});
