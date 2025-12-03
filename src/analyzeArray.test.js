import { experiments } from "webpack";
import { analyzeArray } from "./analyzeArray"

test("check existance", () => {
    expect(analyzeArray).toBeDefined();
    expect(typeof analyzeArray).toBe("function");
})

test("return min", () => {
    expect(analyzeArray([1, 2, 3, 4, 5]).min).toBe(1);
    expect(analyzeArray([5, 6, 7, 8, 9]).min).toBe(5);
})

test("return max", () => {
    expect(analyzeArray([1, 2, 3, 4, 5]).max).toBe(5);
    expect(analyzeArray([5, 6, 7, 8, 9]).max).toBe(9);
});

test("return average", () => {
    expect(analyzeArray([1, 2, 3, 4, 5]).average).toBe(3);
    expect(analyzeArray([5, 6]).average).toBe(5.5)
})

test("return lenght", () => {
    expect(analyzeArray([1, 2, 3, 4, 5]).length).toBe(5);
    expect(analyzeArray([]).length).toBe(0);
})

test("whole object", () => {
    const obj = analyzeArray([1,8,3,4,2,6]);

    expect(obj).toStrictEqual({
        "min": 1,
        "max": 8,
        "average": 4,
        "length": 6
    })
})