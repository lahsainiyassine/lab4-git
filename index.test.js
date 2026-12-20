const { add, multiply } = require('./index.js');
const assert = require('assert');

assert.strictEqual(add(2, 3), 5, 'add(2, 3) doit retourner 5');
assert.strictEqual(multiply(4, 5), 20, 'multiply(4, 5) doit retourner 20');
console.log('Tous les tests ont réussi !');
