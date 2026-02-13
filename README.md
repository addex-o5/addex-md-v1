# XBug-Bot V5

XBug-Bot is a powerful WhatsApp War Bot built with Node.js and the Baileys library. It features a wide range of tools for media conversion, group management, and specialized "bug" commands.

## 🚀 Features

- **War Features**: Various bug and crash commands for "WhatsApp War" enthusiasts.
- **Media Conversion**: Convert stickers to images/videos, audio to VN, and more.
- **Group Management**: Automated group controls, tagall, hidetag, promote/demote, etc.
- **Auto Status View**: Automatically views your contacts' statuses.
- **Database System**: Store and retrieve custom videos, images, stickers, and documents.
- **Pairing Code Authentication**: Connect to WhatsApp without scanning a QR code.

## 🛠 Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher recommended)
- [FFmpeg](https://ffmpeg.org/) (for media processing)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/DGXeon/XBug-Bot.git
   cd XBug-Bot
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Configure the bot:
   Open `settings.js` and update the owner information and other preferences.

4. Start the bot:
   ```bash
   npm start
   ```

## 🔑 Getting the Session (creds.json)

To run the bot, you need an authenticated session. You can generate one easily using the built-in pairing script.

1. Run the pairing script:
   ```bash
   node pair.js
   ```
2. Enter your WhatsApp phone number (with country code, e.g., `+916909137213`).
3. You will receive a 8-character pairing code.
4. Open WhatsApp on your phone -> Linked Devices -> Link a Device -> Link with phone number instead.
5. Enter the code shown in your terminal.
6. Once connected, your session file will be saved at `session/creds.json`.

## 📜 Commands

The bot uses various prefixes (default: `!`, `.`, `#`, `&`). Send `!menu` to see the full list of commands.

### Categories:
- **Bug Menu**: `xreact`, `xkill`, `iosbug`, etc.
- **Owner Menu**: `getsession`, `backup`, `mode`, etc.
- **Group Menu**: `tagall`, `kick`, `add`, `promote`, etc.
- **Convert Menu**: `sticker`, `toimage`, `tovideo`, etc.
- **Database Menu**: `addvideo`, `liststicker`, etc.

## ⚠️ Disclaimer

This bot is intended for educational purposes and personal use. Use it responsibly. The developers are not responsible for any misuse or account bans.

## 👨‍💻 Credits

- **DGXeon** - Base developer and creator.
- **WhiskeySockets/Baileys** - WhatsApp Web API library.
