# matrix-veerswap-address-guard

A lightweight MIT-licensed TypeScript Matrix bot that validates multi-chain cryptocurrency addresses offline (`!addr <NETWORK> <ADDRESS>`) and reminds room members when a destination tag / memo is required (XRP, XLM, TON, ATOM, EOS, HBAR). Built and maintained by [VeerSwap](https://veerswap.com/).

## Usage

```bash
export MATRIX_HOMESERVER_URL="https://matrix.org"
export MATRIX_ACCESS_TOKEN="your_bot_token"
npm install && npm run build && npm start
```

In any Matrix room where the bot is invited:

```text
!addr XRP rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh
!addr BTC bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4
```

## License

MIT — [VeerSwap](https://veerswap.com/)
