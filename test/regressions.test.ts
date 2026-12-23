import moment from "moment-timezone";
window.moment = moment;

import SimpleDateFormat from "../src/formats/SimpleDateFormat";
import DateTimeFormatter from "../src/formats/DateTimeFormatter";

const sdf = new SimpleDateFormat();
const dtf = new DateTimeFormatter();
const midnight = moment.tz("2020-01-02T00:00:00", "America/New_York");

describe("zone names with no known description", () => {
  const dubai = moment.tz("2026-06-01T12:00:00Z", "Asia/Dubai");

  test.each(["zzzz", "zzzzz", "zzzzzz"])(
    "SimpleDateFormat %s falls back to the offset",
    (token) => {
      expect(sdf.format(dubai, token)).toBe("GMT+04:00");
    },
  );

  test("DateTimeFormatter zzzz falls back to the offset", () => {
    expect(dtf.format(dubai, "zzzz")).toBe("+04:00");
  });
});

describe("literal text", () => {
  test("SimpleDateFormat keeps a leading quoted literal", () => {
    expect(sdf.format(midnight, "'at 'HH")).toBe("at 00");
  });

  test("DateTimeFormatter keeps a leading delimiter", () => {
    expect(dtf.format(midnight, "/yyyy")).toBe("/2020");
  });

  test("DateTimeFormatter unescapes each doubled quote", () => {
    expect(dtf.format(midnight, "'a''b''c'")).toBe("a'b'c");
  });
});

describe("pad modifier", () => {
  test("DateTimeFormatter pads the next field", () => {
    expect(dtf.format(midnight, "ppH")).toBe(" 0");
  });
});
