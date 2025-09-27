const { md5Hash, timeExecution } = require('../helper');

function bruteForceSaltedPinMd5(targetHash) {
    const salts = ['0','1','2','3','4','5','6','7','8','9'];
    const max = 999999;
    let result = null;

    for (let i = 0; i <= max; i++) {
        for (const salt of salts) {
            const pin = i.toString().padStart(6, '0'); // Format 6 digit dengan leading zeros
            const hash = md5Hash(salt + pin);

            if (hash === targetHash) {
                // console.log(`PIN ditemukan: ${salt} + ${pin} dari MD5 hash: ${hash}`);
                result = `${salt} + ${pin} → ${hash}`;
                return result;
            }

            // Log percobaan setiap iterasi
            console.log(`Mencoba: ${salt} + ${pin} → ${hash}`);
        }
    }

    console.log(`Tidak ada PIN yang cocok dengan hash target.`);
    return result;
}

module.exports = { bruteForceSaltedPinMd5 };

// bruteForceSaltedPinMd5("8d4c531eb4b0f54df72aa6839abbeaec");