const { log } = require('console');
const os = require('os');

console.log(os.freemem());  // free memory
console.log(os.homedir());  // home directory
console.log(os.hostname());
console.log(os.release());
console.log(os.type());
