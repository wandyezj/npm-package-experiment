import { test, expect } from "@playwright/test";
import { hello } from "../src/index";

import { ExampleClass as ExampleClassA } from "../dist/a/ExampleClass";
import { ExampleClass as ExampleClassB } from "../dist/b/ExampleClass";

test("basic", () => {
    const actual = hello();
    const expected = "hello";
    expect(actual).toBe(expected);

    console.log(new ExampleClassA().hello());
    console.log(new ExampleClassB().hello());
});
