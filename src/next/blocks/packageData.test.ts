import { describe, expect, it, vi } from "vitest";

import { getPackageDependencies } from "./packageData.js";

vi.mock("node:module", () => ({
	createRequire: () => () => ({
		dependencies: {
			"package-dep": "0.0.2",
		},
		devDependencies: {
			"@vitest/coverage-v8": "2.1.8",
			"package-dev-dep": "0.0.1",
			vitest: "2.1.8",
		},
	}),
}));

describe("packageData", () => {
	it("returns a devDependency when it exists", () => {
		const actual = getPackageDependencies("package-dev-dep");

		expect(actual).toEqual({ "package-dev-dep": "0.0.1" });
	});

	it("returns a dependency when it exists", () => {
		const actual = getPackageDependencies("package-dep");

		expect(actual).toEqual({ "package-dep": "0.0.2" });
	});

	it("throws an error when neither exist", () => {
		const act = () => getPackageDependencies("package-unknown");

		expect(act).toThrowError(
			"package-unknown is neither in package.json's dependencies nor its devDependencies.",
		);
	});

	it("keeps vitest in lockstep with @vitest/coverage-v8", () => {
		const actual = getPackageDependencies("@vitest/coverage-v8", "vitest");

		expect(actual.vitest).toBe(actual["@vitest/coverage-v8"]);
	});
});
