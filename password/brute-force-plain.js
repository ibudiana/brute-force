const { md5Hash } = require('../helper');

function bruteForcePinMd5(targetHash) {
    let result = null;
    const max = 999999;

    for (let i = 0; i <= max; i++) {
        const pin = i.toString().padStart(6, '0'); // Format 6 digit dengan leading zeros
        const hash = md5Hash(pin);

        if (hash === targetHash) {
            // console.log(`PIN ditemukan: ${pin} dari MD5 hash: ${hash}`);
            result = `${pin} → ${hash}`;
            return result;
        }

        // Log percobaan setiap iterasi
        console.log(`Mencoba: ${pin} → ${hash}`);
    }

    console.log(`Tidak ada PIN yang cocok dengan hash target.`);
    return result;
    
}

module.exports = { bruteForcePinMd5 };

// bruteForcePinMd5("0110b96270248f746ecca06f1ce09746");