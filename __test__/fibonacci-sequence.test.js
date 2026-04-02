import {fibs, fibsRec} from "../src/fibonacci-sequence.js";

describe('test the iteration function: fibs', () => {
    test('input is 1', () => {
        expect(fibs(1)).toEqual([1]);
    });
    
    test('input is 2', () => {
        expect(fibs(2)).toEqual([1, 1]);
    });
    
    test('input is 3', () => {
        expect(fibs(3)).toEqual([1, 1, 2]);
    });

    test('input is 4', () => {
        expect(fibs(4)).toEqual([1, 1, 2, 3]);
    });

    test('input is 5', () => {
        expect(fibs(5)).toEqual([1, 1, 2, 3, 5]);
    });
})

describe('test the recursion function: fibsRec', () => {
    test('input is 1', () => {
        expect(fibsRec(1)).toEqual([1]);
    });
    
    test('input is 2', () => {
        expect(fibsRec(2)).toEqual([1, 1]);
    });
    
    test('input is 3', () => {
        expect(fibsRec(3)).toEqual([1, 1, 2]);
    });

    test('input is 4', () => {
        expect(fibsRec(4)).toEqual([1, 1, 2, 3]);
    });

    test('input is 5', () => {
        expect(fibsRec(5)).toEqual([1, 1, 2, 3, 5]);
    });
})