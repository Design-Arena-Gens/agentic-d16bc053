export const scheduleNotification = async (time: string) => {
  if (!('Notification' in window)) return;
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return;

  const [hours, minutes] = time.split(':').map(Number);
  const now = new Date();
  const target = new Date();
  target.setHours(hours, minutes, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);

  const delay = target.getTime() - now.getTime();
  window.setTimeout(() => {
    new Notification('MemoryCoach AI', {
      body: 'Ready for your 10-minute memory workout? Let\'s go!'
    });
  }, delay);
};
