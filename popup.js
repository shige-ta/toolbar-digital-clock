const DEFAULT_SETTINGS = {
  use24h: true,
  showSecondsInPopup: true,
  timeZone: "system"
};

const clockEl = document.getElementById("clock");
const timezoneEl = document.getElementById("timezone");
let settings = { ...DEFAULT_SETTINGS };

chrome.storage.sync
  .get(DEFAULT_SETTINGS)
  .then((stored) => {
    settings = { ...DEFAULT_SETTINGS, ...stored };
    render();
  })
  .catch((error) => console.error("設定読み込みに失敗", error));

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync") {
    return;
  }
  for (const [key, value] of Object.entries(changes)) {
    settings[key] = value.newValue;
  }
  render();
});

function render() {
  const now = new Date();
  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !settings.use24h
  };
  if (settings.showSecondsInPopup) {
    options.second = "2-digit";
  }
  if (settings.timeZone !== "system") {
    options.timeZone = settings.timeZone;
  }
  clockEl.textContent = now.toLocaleTimeString("ja-JP", options);
  timezoneEl.textContent =
    settings.timeZone === "system"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : settings.timeZone;
}

setInterval(render, 1000);
