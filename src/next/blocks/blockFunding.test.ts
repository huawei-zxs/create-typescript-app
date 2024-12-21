import { testBlock } from "create-testers";
import { describe, expect, it } from "vitest";

import { blockFunding } from "./blockFunding.js";
import { optionsBase } from "./options.fakes.js";

describe("blockFunding", () => {
	it("generates a FUNDING.yml with the GitHub funding field when funding is provided", () => {
		const creation = testBlock(blockFunding, {
			options: {
				...optionsBase,
				funding: "Test Funding",
			},
		});

		expect(creation).toMatchInlineSnapshot(`
			{
			  "files": {
			    ".github": {
			      "FUNDING.yml": "github: Test Funding
			",
			    },
			  },
			}
		`);
	});
});
