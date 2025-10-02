const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'demo.txt');
const baseName = path.basename(filePath);
const extName = path.extname(filePath); 
console.log("File Name:", baseName);
console.log("File Extension:", extName);

fs.writeFileSync(filePath, "firstg message.\n");
fs.appendFileSync(filePath, "This is the new line added to the file.\n");
const Data = fs.readFileSync(filePath, 'utf8');
console.log(Data);
fs.unlinkSync(filePath);
//---------------------------------
const os = require('os');
const hostname = os.hostname();
const osType = os.type();
const totalMemory = os.totalmem();
const freeMemory = os.freemem();
function formatMemory(bytes) {
  return (bytes / 1024 / 1024 / 1024).toFixed(2) + ' GB';
}
console.log('System Information:');
console.log('Hostname:', hostname);
console.log('OS Type:', osType);
console.log('Total Memory:', formatMemory(totalMemory));
console.log('Free Memory:', formatMemory(freeMemory));
