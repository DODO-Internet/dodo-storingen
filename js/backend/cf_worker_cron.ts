// npx wrangler deploy -c wrangler.cron.jsonc
// use above command to update worker in cloudflare

// please be aware that the following 2 codes are seen as "invalid code" in visual studio code:
// JSON.parse(env.var);
// env.var.get
// these 2 are REQUIRED to funtion! these are cloudflare variables that visual studio cant know of so it sees it as invalid/non existent



import { connect } from "cloudflare:sockets";

async function tcpCheck(
  ip: string,
  port: number,
): Promise<boolean> {
  console.log("connect");
  const socket = connect({ hostname: ip, port });

  let timeout: ReturnType<typeof setTimeout> | undefined;

  try {
    await Promise.race([
      socket.opened,
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => {
          reject(new Error("Timeout"));
        }, 500);
      }),
    ]);

    return true;
  } catch {
    return false;
  } finally {
    if (timeout) clearTimeout(timeout);
    try {
      socket.close();
    } catch {}
  }
}

export default {
  async scheduled(
    event: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<void> {
    console.log(
      "cron 2 gestart:",
      new Date(event.scheduledTime).toISOString(),
    );

    // SERVERS is a cloudflare secret var
    // on cloudflare
    const servers: string[] = JSON.parse(env.SERVERS);
    // local testing
    // const servers: string[] = require("../../secret/server_ips.json");
    // espected json:
    // [
    //   "server",
    //   "server",
    //   "server",
    //   "server",
    //   "server"
    // ]

    let i = 1;
    const down: string[] = [];

    for (const ip of servers) {
      const online = await tcpCheck(ip, 443);

      console.log(
        `Server ${i}: ${online ? "ONLINE" : "OFFLINE"}`
      );

      if (!online) {
        down.push( "server"+i+" is offline");
      }

      i++;
    }
    
    let downcount: number = await env.STATUS_KV.get("downcount") ?? 0;
    if(down.length > 0){
      downcount++;
    }else{
      downcount = 0;
    }

    console.log(downcount);
    if(downcount > 3){
      console.log(
        "slack bedricht"
      );
      // cloudflare testing
      const webhookUrl: string = JSON.parse(env.Webhookurl);
      // local testing
      // const webhookUrl: string = require("../../secret/slackurl.json");

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: `🚨🚨🚨 Server(s) offline! 🚨🚨🚨 
                \n${down.join("\n")}`,
        }),
      });

      // email can be put here with something like the google gmail api
      
    }
    await env.STATUS_KV.put("downcount", downcount);
  },
} satisfies ExportedHandler<Env>;
