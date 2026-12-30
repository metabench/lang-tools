const { compilers } = require('..');

describe('compilers', () => {
  test('passes the original input and options to the selected compiler', () => {
    const source = Buffer.from('hello');
    const options = { prefix: '>' };
    const result = { code: '>hello' };
    const transform = jest.fn(() => result);
    compilers.load('text', transform);
    compilers.load('other', () => null);

    expect(compilers.compile('text', source, options)).toBe(result);
    expect(transform.mock.calls[0][0]).toBe(source);
    expect(transform.mock.calls[0][1]).toBe(options);
  });

  test('rejects invalid registrations', () => {
    const transform = value => value;
    expect(() => compilers.load('  ', transform)).toThrow(/name/i);
    expect(() => compilers.load(1, transform)).toThrow(/name/i);
    expect(() => compilers.load('invalid', {})).toThrow(/function/i);
  });

  test('rejects duplicate names without replacing the original compiler', () => {
    compilers.load('upper', value => value.toUpperCase());
    expect(() => compilers.load('upper', () => '')).toThrow(/already loaded/i);
    expect(compilers.compile('upper', 'hello')).toBe('HELLO');
  });

  test('only resolves registered names, even for object properties', () => {
    expect(() => compilers.compile('constructor', '')).toThrow(/unknown compiler/i);
    compilers.load('__proto__', value => value);
    expect(compilers.compile('__proto__', 'ok')).toBe('ok');
  });

  test('propagates synchronous errors', () => {
    const error = new SyntaxError('invalid input');
    compilers.load('strict', () => { throw error; });
    expect(() => compilers.compile('strict', '')).toThrow(error);
  });

  test('returns the original promise and preserves rejections', async () => {
    const error = new Error('compilation failed');
    const transform = jest.fn(() => Promise.reject(error));
    compilers.load('async', transform);
    const result = compilers.compile('async', '');
    expect(result).toBe(transform.mock.results[0].value);
    await expect(result).rejects.toBe(error);
  });
});
