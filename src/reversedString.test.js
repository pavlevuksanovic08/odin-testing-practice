import { experiments } from "webpack";
import { reverseString } from "./reversedString";

describe("REVERSE STRING", () => {
    test("check existance", () => {
        expect(reverseString("")).toBeDefined;
    })
    /*test("one character (1)", () => {
        expect(reverseString("q")).toMatch("q");
    });
    test("one characher (2)", () => {
        expect(reverseString("e")).toMatch("e");
    });*/
    test("more charachters (1) ", () => {
        expect(reverseString("abc")).toMatch("cba");
    });
    test("more charachters (2) ", () => {
        expect(reverseString("lkj")).toMatch("jkl");
    });
    test("empty string", () => {
        expect(reverseString("")).toMatch("");
    });
    test("no argument", () => {
        expect(() => reverseString()).toThrow("No string defined");
    });
    test("wrong type of arg", () => {
        expect(() => reverseString(123)).toThrow("No string defined")
    })
})