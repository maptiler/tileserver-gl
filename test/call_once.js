import { expect } from 'chai';
import { callOnce } from '../src/utils.js';

describe('callOnce', function () {
  it('forwards no arguments when called with none (sparse overzoom)', function () {
    const seen = [];
    callOnce((...args) => seen.push(args))();
    expect(seen).to.deep.equal([[]]);
  });

  it('forwards error and response unchanged', function () {
    const seen = [];
    const response = { data: Buffer.from('x') };
    callOnce((...args) => seen.push(args))(null, response);
    expect(seen).to.deep.equal([[null, response]]);
  });

  it('ignores every call after the first', function () {
    let calls = 0;
    const once = callOnce(() => calls++);
    once();
    once(new Error('late'));
    expect(calls).to.equal(1);
  });
});
