const test = require("node:test");
const assert = require("node:assert");
const { saudar } = require("./index");

test("saudar retorna mensagem esperada", () => {
  assert.strictEqual(saudar("Guilherme"), "Olá, Guilherme!");
});
