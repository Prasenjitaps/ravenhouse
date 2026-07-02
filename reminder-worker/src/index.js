export default {
  async scheduled(event, env, ctx) {
    const pagesUrl = env.PAGES_URL || "https://your-production-domain.com";
    const secret = env.CRON_SECRET || "raven_house_quiet_reminder_secret_2026";
    
    const triggerUrl = `${pagesUrl}/api/web-push-reminders?secret=${secret}`;
    
    console.log(`Triggering reminders at: ${triggerUrl}`);
    
    ctx.waitUntil(
      fetch(triggerUrl, {
        method: 'POST'
      }).then(async (res) => {
        const text = await res.text();
        console.log(`Reminders trigger response: ${res.status} - ${text}`);
      }).catch((err) => {
        console.error(`Failed to trigger reminders:`, err);
      })
    );
  }
};
