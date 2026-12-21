'use strict';

describe("Function 'arrayReverse':", () => {
  const arrayReverse = require('./arrayReverse');

  it('should be declared', () => {
    expect(arrayReverse).toBeInstanceOf(Function);
  });

  it('should return an array', () => {
    expect(Array.isArray(arrayReverse([]))).toBe(true);
  });

  it(
    'should return an array with the same length as the ' + 'original array',
    () => {
      expect(arrayReverse(['Mate', 'Academy']).length).toBe(2);
    },
  );

  it('should return an empty array for an empty input array', () => {
    expect(arrayReverse([])).toEqual([]);
  });

  it('should return an array with reversed words', () => {
    expect(arrayReverse(['Mate', 'Academy'])).toEqual(['ymed', 'acAetaM']);
    expect(arrayReverse(['Hell0'])).toEqual(['0lleH']);

    expect(arrayReverse(['I', 'am', 'a', 'student!'])).toEqual([
      '!',
      'tn',
      'e',
      'dutsamaI',
    ]);
  });
});
