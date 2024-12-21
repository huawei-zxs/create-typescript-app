import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const packageData =
	// Importing from above src/ would expand the TS build rootDir
	require("../../../package.json") as typeof import("../../../package.json");

export function getPackageDependencies(...names: string[]) {
	return Object.fromEntries(
		names.map((name) => {
			return [name, getPackageDependency(name)];
		}),
	);
}

export function getPackageDependency(name: string) {
	const version =
		getPackageInner("devDependencies", name) ??
		getPackageInner("dependencies", name);

	if (!version) {
		throw new Error(
			`'${name} is neither in package.json's dependencies nor its devDependencies.`,
		);
	}

	// @vitest/coverage-v8 is published in lockstep with vitest, but it only
	// supports vitest 1.x so far. Pin generated templates to the last known
	// compatible vitest release until coverage-v8 adds 2.x support.
	if (name === "vitest" && version.startsWith("2.")) {
		return "1.6.0";
	}

	return version;
}

function getPackageInner(
	key: "dependencies" | "devDependencies",
	name: string,
) {
	const inner = packageData[key];

	return inner[name as keyof typeof inner] as string | undefined;
}
