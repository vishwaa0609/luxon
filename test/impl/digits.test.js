/* global test expect */
import { parseDigits } from "../../src/impl/digits.js";

test("parseDigits uses Number.parseInt and Number.isNaN correctly", () => {
  expect(parseDigits("123")).toBe(123);
  expect(parseDigits("١٢٣")).toBe(123);
});
