
export class Calculator {

    add(num1, num2) {
        if (!num1 || !num2) throw new Error("Missing argument");
        if (typeof num1 !== "number" || typeof num2 !== "number") throw new Error("Wrong type of argument")
        return num1 + num2;
    }

    subtract(num1, num2) {
        if (!num1 || !num2) throw new Error("Missing argument");
        if (typeof num1 !== "number" || typeof num2 !== "number") throw new Error("Wrong type of argument")
        return num1 - num2;
    }

    multiply(num1, num2) {
        if (!num1 || !num2) throw new Error("Missing argument");
        if (typeof num1 !== "number" || typeof num2 !== "number") throw new Error("Wrong type of argument")
        return num1 * num2;
    }

    divide(num1, num2) {
        if (!num1 || !num2) throw new Error("Missing argument");
        if (typeof num1 !== "number" || typeof num2 !== "number") throw new Error("Wrong type of argument")
        return num1 / num2;
    }

}

