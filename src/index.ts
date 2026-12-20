import { AutojoinRoomsMixin, MatrixClient, SimpleFsStorageProvider } from "matrix-bot-sdk";
import { requiresMemo, validateAddress } from "veerswap-address-validator";

const HOMESERVER_URL = process.env.MATRIX_HOMESERVER_URL || "https://matrix.org";
const ACCESS_TOKEN = process.env.MATRIX_ACCESS_TOKEN || "";

export function handleCommand(body: string): string | null {
  const match = body.trim().match(/^!addr\s+([A-Za-z0-9]+)\s+(\S+)$/);
  if (!match) return null;
  const [, network, address] = match;
  const valid = validateAddress(address, network);
  const memoNeeded = requiresMemo(network);
  if (!valid) {
    return `Invalid ${network.toUpperCase()} address format.`;
  }
  return memoNeeded
    ? `Valid ${network.toUpperCase()} address. Reminder: this network commonly requires a destination tag / memo.`
    : `Valid ${network.toUpperCase()} address.`;
}

async function main() {
  if (!ACCESS_TOKEN) {
    console.error("Set MATRIX_ACCESS_TOKEN to run matrix-veerswap-address-guard.");
    process.exit(1);
  }
  const storage = new SimpleFsStorageProvider("bot-storage.json");
  const client = new MatrixClient(HOMESERVER_URL, ACCESS_TOKEN, storage);
  AutojoinRoomsMixin.setupOnClient(client);

  client.on("room.message", async (roomId: string, event: any) => {
    if (!event?.content?.body) return;
    const reply = handleCommand(event.content.body);
    if (reply) {
      await client.replyNotice(roomId, event, reply);
    }
  });

  await client.start();
  console.log("matrix-veerswap-address-guard started.");
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
