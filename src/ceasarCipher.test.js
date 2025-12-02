import { experiments } from "webpack"
import { ceasarCipher } from "./ceasarCipher"

test("check existance", () => {
    expect(ceasarCipher).toBeDefined();
});

describe("cipher string", () => {
    test("first test", () => {
        expect(ceasarCipher("abc", 3)).toBe("def");
    });
    test("second test", () => {
        expect(ceasarCipher("efg", 3)).toBe("hij")
    })
    test("last in alphabet (lowercase)", () => {
        expect(ceasarCipher("xyz", 3)).toBe("abc");
    })
    test("last in alphabet (uppercase)", () => {
        expect(ceasarCipher("XYZ", 3)).toBe("ABC");
    })
    test("other signs", () => {
        expect(ceasarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!")
    })
})

