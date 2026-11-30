
const TELEGRAM_LINKS = [
  "https://t.me/sfsdfgsf23",
  "https://t.me/Farah16882",
  "https://t.me/Asma0381",
  "https://t.me/Karimi99968",
  "https://t.me/Lina000431314",
  "https://t.me/Amina1122222",
  "https://t.me/Leila75543",
  "https://t.me/siasnni881",
  "https://t.me/Farah16888",
  "https://t.me/Asma2561",
  "https://t.me/Karimi43221",
  "https://t.me/Lina000421314",
  "https://t.me/Amina1122444",
  "https://t.me/Leila7657",
  "https://t.me/Fg199925",
  "https://t.me/Farah18888",
  "https://t.me/Asma3761",
  "https://t.me/Karimi332221",
  "https://t.me/Lina000561314",
  "https://t.me/Amina1122555",
  "https://t.me/Leila96774",
  "https://t.me/sdasdas565",
  "https://t.me/Farah88888888",
  "https://t.me/Asma1924",
  "https://t.me/Karimi88482",
  "https://t.me/Lina451314",
  "https://t.me/Amina1122332",
  "https://t.me/Leila44652",
  "https://t.me/Karimi77871",
  "https://t.me/Amina1122111",
  "https://t.me/PromoWork67",
  "https://t.me/Fg199925"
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
