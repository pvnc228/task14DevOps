const { expect } = require('chai');
const { add } = require('../server');

describe('Math Functions', () => {
  it('adds 2 + 3 correctly', () => {
    expect(add(2, 3)).to.equal(5);
  });
});