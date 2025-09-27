const { md5Hash, readFile } = require('../helper');

function dictionaryAttack(targetHash) {
    const pins = readFile("password/pinlist.txt");
    let result = null;

    if (!pins) {
        console.log("Gagal membaca file pinlist.txt");
        return result;
    }

    for (const pin of pins.split('\n')) {
        const cleanedPin = pin.trim(); // Menghapus spasi atau karakter tak terlihat di file
        const find = bruteForcePinMd5FromFile(cleanedPin, targetHash);

        if (find) {
            // console.log(cleanedPin);
            result = `PIN ditemukan: ${cleanedPin} → ${targetHash}`;
            return result;
        }
    }

    return result;
}

function bruteForcePinMd5FromFile(pin, targetHash) {
    const hash = md5Hash(pin);
    if (hash === targetHash) {
        return true;
    }
    return false;
}

module.exports = { dictionaryAttack };