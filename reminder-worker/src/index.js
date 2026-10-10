export default {
  async scheduled(event, env, ctx) {
    const pagesUrl = env.PAGES_URL || "https://ravenhouse.pages.dev";
    const secret = env.CRON_SECRET || "raven_house_quiet_reminder_secret_2026";
    
    const triggerUrl = `${pagesUrl}/api/web-push-reminders?secret=${secret}`;
    const botUrl = `${pagesUrl}/api/bot-runner?secret=${secret}`;
    
    console.log(`Triggering reminders at: ${triggerUrl}`);
    console.log(`Triggering bot writer engine at: ${botUrl}`);
    
    ctx.waitUntil(
      Promise.allSettled([
        fetch(triggerUrl, { method: 'POST' }).then(async (res) => {
          const text = await res.text();
          console.log(`Reminders trigger response: ${res.status} - ${text}`);
        }),
        fetch(botUrl, { method: 'POST' }).then(async (res) => {
          const text = await res.text();
          console.log(`Bot runner trigger response: ${res.status} - ${text}`);
        })
      ]).catch((err) => {
        console.error(`Scheduled trigger error:`, err);
      })
    );
  }
};
