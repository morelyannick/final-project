export function initializeFooterClock() {
  const timeElement = document.querySelector("#local-time");
  if (!timeElement) return;

  function updateTime() {
    const now = new Date();
    timeElement.dateTime = now.toISOString();
    timeElement.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(now);
  }

  updateTime();
  window.setInterval(updateTime, 60_000);
}
