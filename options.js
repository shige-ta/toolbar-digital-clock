const DEFAULT_SETTINGS = {
  use24h: true,
  showSecondsInPopup: true,
  timeZone: "system"
};

const use24h = document.getElementById("use24h");
const showSeconds = document.getElementById("showSeconds");
const timeZone = document.getElementById("timeZone");
const statusEl = document.getElementById("status");
const saveButton = document.getElementById("save");

chrome.storage.sync
  .get(DEFAULT_SETTINGS)
  .then((settings) => {
    use24h.checked = settings.use24h;
    showSeconds.checked = settings.showSecondsInPopup;
    timeZone.value = settings.timeZone;
  })
  .catch((error) => console.error("設定取得に失敗", error));

saveButton.addEventListener("click", () => {
  chrome.storage.sync
    .set({
      use24h: use24h.checked,
      showSecondsInPopup: showSeconds.checked,
      timeZone: timeZone.value
    })
    .then(() => {
      statusEl.textContent = "保存しました";
      setTimeout(() => (statusEl.textContent = ""), 1500);
    })
    .catch((error) => {
      console.error("保存に失敗", error);
      statusEl.textContent = "保存に失敗しました";
    });
});
