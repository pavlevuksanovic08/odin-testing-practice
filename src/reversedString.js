export function reverseString(string) {
    if (typeof string !== "string") throw new Error("No string defined");
    return string.split("").reverse().join("");
}