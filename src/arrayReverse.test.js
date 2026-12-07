'use strict';

describe(`Function 'arrayReverse':`, () => {
  const arrayReverse = require('./arrayReverse');

  it('should be declared', () => {
    expect(arrayReverse).toBeInstanceOf(Function);
  });

  it('should return an array', () => {
    const words = ['Hello'];

    const result = arrayReverse(words);

    expect(Array.isArray(result)).toBe(true);
  });

  it('should reverse a single string', () => {
    const words = ['Hell0'];

    expect(arrayReverse(words)).toEqual(['0lleH']);
  });

  it('should reverse strings and their order', () => {
    const words = ['Mate', 'Academy'];

    expect(arrayReverse(words)).toEqual(['ymed', 'acAetaM']);
  });

  it('should preserve the original lengths of strings', () => {
    const words = ['I', 'am', 'a', 'student!'];

    const result = arrayReverse(words);

    expect(result).toEqual(['!', 'tn', 'e', 'dutsamaI']);
    expect(result.map((word) => word.length)).toEqual([1, 2, 1, 8]);
  });

  it('should work with numbers and special characters', () => {
    const words = ['A1!', '@B2'];

    expect(arrayReverse(words)).toEqual(['2B@', '!1A']);
  });

  it('should handle an empty array', () => {
    const words = [];

    expect(arrayReverse(words)).toEqual([]);
  });

  it('should return the same array that was passed', () => {
    const words = ['Hello', 'World'];

    const result = arrayReverse(words);

    expect(result).toBe(words);
  });
});
