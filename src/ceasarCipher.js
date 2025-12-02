
export function ceasarCipher(string, factor) {
    let arr = string.split("");
    arr = arr.map(element => {   
        let code = element.charCodeAt();

        if (!isLetter(code)) return element;

        let isLower = isCharLower(code);

        code += factor;

        if (code > "z".charCodeAt() && isLower) {code = (code - "z".charCodeAt()) + "a".charCodeAt() - 1};
        if (code > "Z".charCodeAt() && !isLower) {code = (code - "Z".charCodeAt()) + "A".charCodeAt() - 1};

        return String.fromCharCode(code)
    })
    return arr.join("");
}


function isLetter(code) {
    return (code >= "A".charCodeAt() && code <= "Z".charCodeAt()) ||
            (code >= "a".charCodeAt() && code <= "z".charCodeAt());
}

function isCharLower(code) {
    return code > 96;
}