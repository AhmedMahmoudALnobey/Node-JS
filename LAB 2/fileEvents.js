const EventEmitter = require('events');
const fs = require('fs');

const fileEmitter = new EventEmitter();

fileEmitter.on('fileCreated', (filename) => {
    console.log(`File created: ${filename}`);
});

fileEmitter.on('fileRead', (filename, content) => {
    console.log(`File read: ${filename}`);
    console.log("Content:", content);
});

fileEmitter.on('fileDeleted', (filename) => {
    console.log(`File deleted: ${filename}`);
});

const filename = 'test.txt';
fs.writeFile(filename, 'This is a test file.', (err) => {
    if (err) throw err;
    fileEmitter.emit('fileCreated', filename);
    fs.readFile(filename, 'utf8', (err, data) => {
        if (err) throw err;
        fileEmitter.emit('fileRead', filename, data);
        fs.unlink(filename, (err) => {
            if (err) throw err;
            fileEmitter.emit('fileDeleted', filename);
        });
    });
});