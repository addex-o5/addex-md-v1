const { default: makeWASocket, useMultiFileAuthState, delay, PHONENUMBER_MCC } = require("@whiskeysockets/baileys");
const pino = require("pino");
const readline = require("readline");
const fs = require("fs");
const chalk = require("chalk");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (text) => new Promise((resolve) => rl.question(text, resolve));

async function startPairing() {
    console.log(chalk.blue.bold("\n--- XBug-Bot Session Generator ---"));

    const { state, saveCreds } = await useMultiFileAuthState("./session");

    const sock = makeWASocket({
        logger: pino({ level: "silent" }),
        printQRInTerminal: false,
        auth: state,
        browser: ["Ubuntu", "Chrome", "20.0.04"],
    });

    if (!sock.authState.creds.registered) {
        let phoneNumber = await question(chalk.green("\nPlease enter your WhatsApp number (with country code, e.g., +916909137213):\n> "));
        phoneNumber = phoneNumber.replace(/[^0-9]/g, "");

        if (!Object.keys(PHONENUMBER_MCC).some(v => phoneNumber.startsWith(v))) {
            console.log(chalk.red("\nInvalid country code. Please try again with a valid number."));
            process.exit(0);
        }

        await delay(3000);
        try {
            let code = await sock.requestPairingCode(phoneNumber);
            code = code?.match(/.{1,4}/g)?.join("-") || code;
            console.log(chalk.black.bgGreen("\nYour Pairing Code:"), chalk.white.bold(code));
            console.log(chalk.yellow("\nEnter this code on your phone's WhatsApp: Linked Devices -> Link a Device -> Link with phone number instead."));
        } catch (error) {
            console.error(chalk.red("Error requesting pairing code:"), error);
            process.exit(1);
        }
    } else {
        console.log(chalk.green("\nDevice is already registered. Credentials found in ./session folder."));
        process.exit(0);
    }

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", async (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === "open") {
            console.log(chalk.green.bold("\nConnection Successful!"));
            console.log(chalk.cyan("Your session has been saved in the './session' folder as 'creds.json'."));
            console.log(chalk.yellow("You can now start the bot using 'npm start'.\n"));
            await delay(5000);
            process.exit(0);
        } else if (connection === "close") {
            const reason = lastDisconnect?.error?.output?.statusCode;
            if (reason !== 401) {
                console.log(chalk.red("\nConnection closed. Please try again."));
                process.exit(1);
            }
        }
    });
}

startPairing();
