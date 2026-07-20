import test from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../src/hello.js";

test("returns the default hello world greeting", () => {
  assert.equal(greeting(), "Hello, world!");
});

test("returns a named greeting when a name is provided", () => {
  assert.equal(greeting("Ada"), "Hello, Ada!");
});

test("returns the default greeting when given a blank name", () => {
  assert.equal(greeting(""), "Hello, world!");
});

test("returns a Spanish greeting when language is es", () => {
  assert.equal(greeting("Ada", "es"), "Hola, Ada!");
});

test("returns Spanish world greeting when no name and language is es", () => {
  assert.equal(greeting("", "es"), "Hola, mundo!");
});

test("returns English greeting for unknown language", () => {
  assert.equal(greeting("Ada", "fr"), "Hello, Ada!");
});

test("returns shouted English greeting when shout is true", () => {
  assert.equal(greeting("Ada", "en", true), "HELLO, ADA!");
});

test("returns shouted Spanish greeting when shout is true", () => {
  assert.equal(greeting("Ada", "es", true), "HOLA, ADA!");
});

test("returns non-shouted greeting when shout is false", () => {
  assert.equal(greeting("Ada", "es", false), "Hola, Ada!");
});
