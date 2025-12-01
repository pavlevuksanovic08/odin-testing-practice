import { Calculator } from "./calculator";


const calc = new Calculator();

const operations = [
    ["add", 2, 3, 5],
    ["subtract", 7, 5, 2],
    ["multiply", 3, 4, 12],
    ["divide", 21, 3, 7],
];

test("calculator existance", () => {
    expect(calc).toBeDefined();
});

describe("calculator methods", () => {
    test.each(operations)("method %s should exist", (name) => {
         expect(calc[name]).toBeDefined();
         expect(typeof calc[name]).toBe("function");
    })
})

describe("calculator calls", () => {
    test.each(operations)("%s(%i, %i) equal to %i", (name, a, b, result) => {
        expect(calc[name](a, b)).toBe(result);
    })
})

describe("calculator arguments", () => {
    test.each(operations)("%s missing arguments", (name, a) => {
        expect(() => calc[name](a)).toThrow("Missing argument");
    })
    test.each(operations)("%s no arguments", (name) => {
        expect(() => calc[name]()).toThrow("Missing argument");
    })
})

describe("calculator argument type", () => {
    test.each(operations)("wrong arg type", (name) => {
        expect(() => calc[name]("5")).toThrow("Missing argument");
    })
})

