const crypto = require('crypto');
const fs = require('fs');

function md5Hash(input) {
    return crypto.createHash('md5').update(input).digest("hex");
}

function KDFMd5Hash(input) {
    const h1 = md5Hash(input);
    const h2 = md5Hash(h1);
    const h3 = md5Hash(h2);
    return h3;
}

function readFile(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return data;
    } catch {
        return null;
    }
}

function timeExecution(startTime, fn) {
    const result = fn();
    const endTime = Date.now();
    const time = endTime - startTime;
    return { time, result };
}

module.exports = { md5Hash, KDFMd5Hash, readFile, timeExecution };
