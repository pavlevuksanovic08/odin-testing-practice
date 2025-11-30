import {capitalize} from "./capitalize"

describe("capitalize test", () => {
    test("check existance", () => {
        expect(capitalize("string")).toBeDefined;
    });
    test("capitalizing one characher (1)", () => {
        expect(capitalize('e')).toMatch('E');
    });
    test("capitalizing one characher (1)", () => {
        expect(capitalize('p')).toMatch('P')
    });
    test("capitalizing whole word", () => {
        expect(capitalize("pavle")).toMatch("Pavle");
    });
    test("empty string", () => {
        expect(capitalize("")).toMatch("");
    });
    test("no string", () => {
        expect(() => capitalize()).toThrow("No string defined")
    })
})