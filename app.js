const inquirer = require("inquirer");
const { spawn } = require("child_process");

const {timeExecution} = require('./helper');
const {bruteForcePinMd5} = require('./password/brute-force-plain');
const {bruteForceSaltedPinMd5} = require('./password/brute-force-unknown-salt');
const {bruteForceSaltedPinKDFMd5} = require('./password/brute-force-unknown-salt-kdf-3');
const {dictionaryAttack} = require('./password/dictionary-attack');

// const time = timeExecution(Date.now(), () => bruteForcePinMd5("0110b96270248f746ecca06f1ce09746"));
// console.log(`Waktu eksekusi: ${time} ms`);

// const time = timeExecution(Date.now(), () => bruteForceSaltedPinMd5("8d4c531eb4b0f54df72aa6839abbeaec"));
// console.log(`Waktu eksekusi: ${time} ms`);

// const time = timeExecution(Date.now(), () => bruteForceSaltedPinKDFMd5("b20f8b0405b88e2b0b50eb3356d34ba7"));
// console.log(`Waktu eksekusi: ${time} ms`);

// const time = timeExecution(Date.now(), () => dictionaryAttack());
// console.log(`Waktu eksekusi: ${time} ms`);

// const {time, result} = timeExecution(Date.now(), () => dictionaryAttack());
// console.log(`Waktu eksekusi: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan'));

async function brutePassword() {

    const { bruteForceType } = await inquirer.prompt([
        {
        type: "list",
        name: "bruteForceType",
        message: "Pilih jenis brute force:",
        choices: [
            { name: "Brute Force Plain", value: "bf-plain" },
            { name: "Brute Force Unknown Salt", value: "bf-unknown-salt" },
            { name: "Brute Force Unknown Salt + KDF 3", value: "bf-unknown-salt-kdf-3" },
            { name: "Dictionary Attack", value: "dictionary-attack" },
        ],
        },
    ]);

    if (bruteForceType === "bf-plain") {
        const {time, result} = timeExecution(Date.now(), () => bruteForcePinMd5("0110b96270248f746ecca06f1ce09746"));
        console.log(`Waktu eksekusi: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan'));
        return `Waktu eksekusi Brute Force Plain: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan');
    }else if (bruteForceType === "bf-unknown-salt") {
        const {time, result} = timeExecution(Date.now(), () => bruteForceSaltedPinMd5("8d4c531eb4b0f54df72aa6839abbeaec"));
        console.log(`Waktu eksekusi: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan'));
        return `Waktu eksekusi Brute Force Unknown Salt: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan');
    }else if (bruteForceType === "bf-unknown-salt-kdf-3") {
        const {time, result} = timeExecution(Date.now(), () => bruteForceSaltedPinKDFMd5("b20f8b0405b88e2b0b50eb3356d34ba7"));
        console.log(`Waktu eksekusi: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan'));
        return `Waktu eksekusi Brute Force Unknown Salt + KDF 3: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan');
    }
    else if (bruteForceType === "dictionary-attack") {
        const {time, result} = timeExecution(Date.now(), () => dictionaryAttack("0110b96270248f746ecca06f1ce09746"));
        console.log(`Waktu eksekusi: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan'));
        return `Waktu eksekusi Brute Force Dictionary Attack: ${time} ms` + (result ? `, PIN ditemukan: ${result}` : ', PIN tidak ditemukan');
    }

}

async function runApp() {
    console.log("=== Aplikasi Brute Force Password ===");
    let data = [];

    while (true) {
        const result = await brutePassword();
        data.push(result);
        const { again } = await inquirer.prompt([
            {
                type: "confirm",
                name: "again",
                message: "Ingin mencoba lagi?",
                default: false,
            },
        ]);

        if (!again) {
            break;
        }
    }

    console.table(data);
}

runApp();