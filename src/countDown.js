export function countDown(n) {
    if (typeof n !== "number" || n <= 0) {
        throw new Error("Пожалуйста, введите положительное число");
    }

    let result = "";
    for (let i = n; i >= 1; i--) {
        result += i + " ";
    }

    console.log(result.trim());
    return result.trim();
}
