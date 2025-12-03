
export function analyzeArray(arr) {
    
    return {
        "min": Math.min(...arr),
        "max": Math.max(...arr),
        "average": arr.reduce((acc, curr) => acc += curr, 0) / arr.length,
        "length": arr.length
    }
}