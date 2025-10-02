function getCurrentTimestamp() {
    const now = new Date();
    return now.toLocaleTimeString();
}
function info(message) {
    console.log(`[INFO] [${getCurrentTimestamp()}] ${message}`);
}
function error(message) {
    console.error(`[ERROR] [${getCurrentTimestamp()}] ${message}`);
}
function warn(message) {
    console.warn(`[WARN] [${getCurrentTimestamp()}] ${message}`);
}
module.exports = {
    info,
    error,
    warn
};