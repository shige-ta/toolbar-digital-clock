const DEFAULT_SETTINGS = {
  use24h: true,
  showSecondsInPopup: true,
  timeZone: "system"
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setBadgeBackgroundColor({ color: "#1c1c1c" });
  chrome.action.setTitle({ title: "現在時刻" });
  chrome.alarms.create("tick", { periodInMinutes: 1 });
  updateBadge();
});

chrome.runtime.onStartup.addListener(updateBadge);

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "tick") {
    updateBadge();
  }
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "sync" && ("use24h" in changes || "timeZone" in changes)) {
    updateBadge();
  }
});

async function getSettings() {
  const stored = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  return { ...DEFAULT_SETTINGS, ...stored };
}

async function updateBadge() {
  const settings = await getSettings();
  const now = new Date();
  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !settings.use24h
  };
  if (settings.timeZone !== "system") {
    options.timeZone = settings.timeZone;
  }
  const text = now
    .toLocaleTimeString("ja-JP", options)
    .replace(":", "")
    .slice(0, 4);
  chrome.action.setBadgeText({ text });
}

export {};
