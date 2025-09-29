const EventEmitter = require('node:events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('Waterfull', () => {
  console.log('please turn of the motor!'); // runs 2nd
  setTimeout(() => {
  console.log('please turn of the motor! its a gentle reminder');   // runs 4th
  }, 2000);
});

console.log("the script is still running"); // runs 1st


// when waterfall event fired do...console.log()
myEmitter.emit('Waterfull');
console.log("chester is fucking alive!");   // runs 3rd
