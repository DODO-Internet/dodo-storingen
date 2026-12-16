export default {
  async scheduled(
    event: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<void> {
    console.log("cron 2 gestart:", new Date(event.scheduledTime).toISOString());
  },
} satisfies ExportedHandler<Env>;