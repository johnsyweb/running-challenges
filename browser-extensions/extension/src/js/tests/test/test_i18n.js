const { JSDOM } = require("jsdom");
const { window } = new JSDOM("<html/>");
global.window = window;
global.document = window.document;
global.$ = global.jQuery = require("jquery");

const assert = require("assert");
const rewire = require("rewire");

describe("i18n.js", function () {
  describe("get_normalised_volunteer_role", function () {
    let logged;
    let get_normalised_volunteer_role;

    beforeEach(function () {
      logged = [];
      const i18n = rewire("../../lib/i18n.js");
      i18n.__set__("console", { log: (message) => logged.push(message) });
      get_normalised_volunteer_role = i18n.__get__(
        "get_normalised_volunteer_role",
      );
    });

    it("recognises Ambassador as a known role", function () {
      assert.equal(get_normalised_volunteer_role("Ambassador"), "Ambassador");
      assert.deepEqual(logged, []);
    });

    it("recognises Event Director as a known role", function () {
      assert.equal(
        get_normalised_volunteer_role("Event Director"),
        "Event Director",
      );
      assert.deepEqual(logged, []);
    });

    it("passes an unknown role through and reports it", function () {
      assert.equal(get_normalised_volunteer_role("Mascot"), "Mascot");
      assert.deepEqual(logged, ["I18N: UNKNOWN VOLUNTEER ROLE: Mascot"]);
    });
  });
});
