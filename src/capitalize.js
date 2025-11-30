export function capitalize(string) {
    if (typeof string !== "string") {
        throw new Error("No string defined");
    }
    if (string.length === 0) return "";
    return string[0].toUpperCase() + string.slice(1);
}