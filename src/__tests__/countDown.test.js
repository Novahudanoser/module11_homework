import { countDown } from "../countDown.js";

describe('countDown function', () => {
    // Успешные тест-кейсы
    test('должен возвращать правильный отсчет для положительного числа', () => {
        expect(countDown(3)).toBe('3 2 1');
        expect(countDown(5)).toBe('5 4 3 2 1');
        expect(countDown(1)).toBe('1');
        expect(countDown(10)).toBe('10 9 8 7 6 5 4 3 2 1');
    });

    test('должен корректно обрабатывать большие числа', () => {
        const result = countDown(100);
        const expected = Array.from({length: 100}, (_, i) => 100 - i).join(' ');
        expect(result).toBe(expected);
    });

    // Неудачные тест-кейсы
    test('должен выбрасывать ошибку для нуля', () => {
        expect(() => countDown(0)).toThrow('Пожалуйста, введите положительное число');
    });

    test('должен выбрасывать ошибку для отрицательного числа', () => {
        expect(() => countDown(-5)).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown(-1)).toThrow('Пожалуйста, введите положительное число');
    });

    test('должен выбрасывать ошибку для нечисловых значений', () => {
        expect(() => countDown('abc')).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown(null)).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown(undefined)).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown(true)).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown(false)).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown([1, 2, 3])).toThrow('Пожалуйста, введите положительное число');
        expect(() => countDown({})).toThrow('Пожалуйста, введите положительное число');
    });

    // Корнер-кейсы
    test('должен корректно обрабатывать минимальное положительное число', () => {
        expect(countDown(1)).toBe('1');
    });
});