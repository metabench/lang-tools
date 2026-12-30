const Transformer = require('./transformer');

const transforms = new Map();

function validate_name(name) {
    if (typeof name !== 'string' || !name.trim()) {
        throw new TypeError('Compiler name must be a non-empty string');
    }
}

class Compiler extends Transformer {
    constructor(spec) {
        super(spec);
    }

    static load(name, transform) {
        validate_name(name);
        if (typeof transform !== 'function') {
            throw new TypeError('Compiler must be a function');
        }
        if (transforms.has(name)) {
            throw new Error(`Compiler already loaded: ${name}`);
        }
        transforms.set(name, transform);
    }

    static compile(name, source, options) {
        validate_name(name);
        const transform = transforms.get(name);
        if (!transform) {
            throw new Error(`Unknown compiler: ${name}`);
        }
        return transform(source, options);
    }
}

module.exports = Compiler;
