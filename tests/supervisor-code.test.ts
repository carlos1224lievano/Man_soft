process.env.SUPERVISOR_CODES = "111111, 222222";

import {
  getAllowedSupervisorCodes,
  isSupervisorCodeValid,
} from "../src/config/supervisorCodes";

describe("Supervisor code validation", () => {
  it("accepts codes that exist in configuration", () => {
    expect(isSupervisorCodeValid("111111")).toBe(true);
    expect(isSupervisorCodeValid("222222")).toBe(true);
  });

  it("rejects codes that are not configured", () => {
    expect(isSupervisorCodeValid("333333")).toBe(false);
  });

  it("rejects codes that do not match the numeric format", () => {
    expect(isSupervisorCodeValid("abc123")).toBe(false);
    expect(isSupervisorCodeValid("12345")).toBe(false);
  });

  it("exposes the codes to help clients render UI hints", () => {
    expect(getAllowedSupervisorCodes()).toEqual(["111111", "222222"]);
  });
});
