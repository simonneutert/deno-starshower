import { assertEquals } from "@std/assert";

const { verifyCliArguments } = await import("../lib/cli-args.ts");

Deno.test("verifyCliArguments accepts allowed arguments", () => {
  assertEquals(
    verifyCliArguments({
      _: ["simonneutert"],
      "group-by-year": true,
      "no-json": true,
      help: false,
    }),
    true,
  );
});

Deno.test("verifyCliArguments rejects unknown arguments", () => {
  assertEquals(
    verifyCliArguments({
      _: ["simonneutert"],
      unknown: true,
    }),
    false,
  );
});
