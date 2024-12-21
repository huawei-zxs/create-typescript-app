import { execaCommand } from "execa";
import { describe, expect, test } from "vitest";

describe("type check", () => {
	test("pnpm tsc passes", async () => {
		const { stdout, stderr, exitCode } = await execaCommand("tsc --noEmit", {
			reject: false,
		});

		expect(
			exitCode,
			`tsc exited with code ${exitCode}\n${stderr || stdout}`,
		).toBe(0);
	}, 30_000);
});
