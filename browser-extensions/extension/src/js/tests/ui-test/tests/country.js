// @ts-check
const { test: base, expect } = require("@playwright/test");

const test = base.extend({
  countryDomain: ["parkrun.org.uk", { option: true }],
});

module.exports = { test, expect };
