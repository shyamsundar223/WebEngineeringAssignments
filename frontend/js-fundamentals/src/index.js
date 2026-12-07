import { sleep } from './async-utils.js';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { add } = require('./legacy.cjs');

console.log('start');
await sleep(100); // top-level await works in ESM
console.log('done after 100ms');