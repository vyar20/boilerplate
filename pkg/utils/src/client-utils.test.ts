/// <reference types="bun" />

import { describe, expect, test } from "bun:test";
import { p } from "./client-utils";

describe("Client Utility Test", () => {
  test("p > Success", async () => {
    const testString = async (value: unknown) => {
      return typeof value === "string";
    };

    const testNumber = async (value: unknown) => {
      return typeof value === "number";
    };
    const [_errString, string] = await p(testString("someValue"));
    const [_errNumber, number] = await p(testNumber(124123));

    expect(string).toBe(true);
    expect(number).toBe(true);
  });

  test("p > Failed", async () => {
    const testString = async (value: unknown) => {
      return typeof value === "string";
    };

    const testNumber = async (value: unknown) => {
      return typeof value === "number";
    };
    const [_errString, string] = await p(testString(123124123));
    const [_errNumber, number] = await p(testNumber("asdfasdfa"));

    expect(string).toBe(false);
    expect(number).toBe(false);
  });
});
