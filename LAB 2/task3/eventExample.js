const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on('userLoggedIn', (username) => {
    console.log(`User logged in: ${username}`);
});
myEmitter.emit('userLoggedIn', 'Alice');
myEmitter.emit('userLoggedIn', 'Bob');
myEmitter.emit('userLoggedIn', 'Charlie');