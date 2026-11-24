import { describe, expect, it } from "vitest";
import { toggleCompare } from "@/lib/compare-logic";

describe("compare rule", () => {
  it("allows at most three institutions", () => {
    const r = toggleCompare(["a", "b", "c"], "d");
    expect(r.status).toBe("full");
    expect(r.list).toEqual(["a", "b", "c"]);
  });

  it("removes an institution that is already added", () => {
    expect(toggleCompare(["a", "b"], "a").list).toEqual(["b"]);
  });
});
