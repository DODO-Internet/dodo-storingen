// npx wrangler deploy -c wrangler.cron.jsonc
// use above command to update worker in cloudflare


import { connect } from "cloudflare:sockets";

async function tcpCheck(
  ip: string,
  port: number,
  timeoutMs = 5000,
): Promise<boolean> {
  const socket = connect({ hostname: ip, port });

  let timeout: ReturnType<typeof setTimeout> | undefined;

  try {
    await Promise.race([
      socket.opened,
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => {
          reject(new Error("Timeout"));
        }, timeoutMs);
      }),
    ]);

    return true;
  } catch {
    return false;
  } finally {
    if (timeout) clearTimeout(timeout);

    try {
      await socket.close();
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
    const servers: string[] = JSON.parse(env.SERVERS);

    let i = 1;

    for (const ip of servers) {
      const online = await tcpCheck(ip, 443);

      console.log(
        `Server ${i}: ${online ? "ONLINE" : "OFFLINE"}`
      );

      i++;
    }
  },
} satisfies ExportedHandler<Env>;
