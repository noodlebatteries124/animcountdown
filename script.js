const TARGET_DATE = "2027-02-05T00:00:00+08:00";

const target = new Date(TARGET_DATE).getTime();
const statusEl = document.getElementById("status");
const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

const pad = (n) => String(n).padStart(2, "0");

function update() {
  const diff = target - Date.now();

  if (isNaN(diff) || diff <= 0) {
    statusEl.textContent = "IT IS TIME.";
    els.days.textContent = els.hours.textContent = els.minutes.textContent = els.seconds.textContent = "00";
    return;
  }

  const total = Math.floor(diff / 1000);
  els.days.textContent = pad(Math.floor(total / 86400));
  els.hours.textContent = pad(Math.floor((total % 86400) / 3600));
  els.minutes.textContent = pad(Math.floor((total % 3600) / 60));
  els.seconds.textContent = pad(total % 60);
}

update();
setInterval(update, 1000);