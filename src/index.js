
const TELEGRAM_LINKS = [
  "https://t.me/Ahmad919998",
  "https://t.me/siasnni881",
  "https://t.me/natasa168999",
  "https://t.me/Ahmad1123256",
  "https://t.me/sfsdfgsf23",
  "https://t.me/natasa168988",
  "https://t.me/Ahmad123QW31",
  "https://t.me/sdasdas565",
  "https://t.me/natasa888777",
  "https://t.me/Ahmad876731",
  "https://t.me/Fg199925",
  "https://t.me/natasa181818",
  "https://t.me/Ahmad5756464"
];

export class GlobalCounter {
  constructor(ctx, env) {
    this.ctx = ctx;
  }

  async fetch(request) {
    if (request.method !== "GET") {
      return new Response("Method Not Allowed", {
        status: 405
      });
    }

    try {
      const link = await this.ctx.storage.transaction(
        async (txn) => {
          const counter = (await txn.get("counter")) ?? 0;

          const index = counter % TELEGRAM_LINKS.length;
          const selectedLink = TELEGRAM_LINKS[index];

          await txn.put(
            "counter",
            (counter + 1) % TELEGRAM_LINKS.length
          );

          return selectedLink;
        }
      );

      return new Response(null, {
        status: 302,
        headers: {
          "Location": link,
          "Cache-Control": "no-store"
        }
      });

    } catch (error) {
      return new Response(
        "Worker Error: " + error.message,
        { status: 500 }
      );
    }
  }
}

export default {
  async fetch(request, env) {
    const id = env.LINK_COUNTER.idFromName("global");
    const counter = env.LINK_COUNTER.get(id);

    return counter.fetch(request);
  }
};
