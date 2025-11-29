const API_URL = "https://ai500backend.onrender.com/full-aqi";

let trendChart;
let forecastChart;
let currentLang = "en";

const langStrings = {
  en: {
    brand: "UzAirSense",
    mini_aqi: "AQI",
    section_current: "Current Air Quality",
    label_city: "City",
    label_updated: "Updated just now",
    msg_now_title: "Right now",
    msg_sensitive_title: "Sensitive groups",
    msg_general_title: "General advice",
    msg_mask_title: "Mask",
    section_best: "Best Times to Breathe",
    section_best_hint: "Plan outdoor activities during these cleaner air windows.",
    section_health: "What This Means for You",
    section_trend_past: "Air Quality Trend (Past 24h)",
    section_trend_past_hint: "How air quality moved over the last 24 hours.",
    section_trend_next: "Forecast (Next 24h)",
    section_trend_next_hint: "Predicted AQI based on PM2.5, PM10 and weather.",
    footer_tag: "Model-based AQI estimation for Uzbekistan cities.",
    footer_live_note: "Live AQI powered by API Ninjas and Open-Meteo",
    no_best_times: "No especially clean windows in the next 24h.",
    health_good: [
      "Generally safe for outdoor activities.",
      "Sensitive individuals can follow normal routines.",
      "Keep windows slightly open for ventilation."
    ],
    health_moderate: [
      "Mostly safe for outdoor activities.",
      "Sensitive groups should limit very long efforts.",
      "Consider airing your home during cleaner hours."
    ],
    health_unhealthy: [
      "Limit long or intense outdoor activities.",
      "Children and sensitive individuals should stay indoors more.",
      "Keep windows closed and use masks if outside."
    ],
    health_very_unhealthy: [
      "Avoid outdoor activities if possible.",
      "Children, elderly and sensitive individuals should stay indoors.",
      "Wear a certified mask if you must go outside."
    ],
    health_hazardous: [
      "Stay indoors and keep windows tightly closed.",
      "Avoid any outdoor physical activity.",
      "Use high-quality masks and purification if available."
    ]
  },
  uz: {
    brand: "UzAirSense",
    mini_aqi: "AQI",
    section_current: "Joriy havo sifati",
    label_city: "Shahar",
    label_updated: "Hozirgina yangilandi",
    msg_now_title: "Hozir",
    msg_sensitive_title: "Senzitiv guruhlar",
    msg_general_title: "Umumiy tavsiya",
    msg_mask_title: "Ni qop",
    section_best: "Bugun eng yaxshi nafas olish vaqtlari",
    section_best_hint: "Toza havo oynalariga moslab tashqariga chiqing.",
    section_health: "Siz uchun nimani anglatadi",
    section_trend_past: "So‘nggi 24 soat tendensiyasi",
    section_trend_past_hint: "So‘nggi 24 soat ichida AQI qanday o‘zgargan.",
    section_trend_next: "Keyingi 24 soat prognozi",
    section_trend_next_hint: "PM2.5, PM10 va ob-havoga asoslangan AQI prognozi.",
    footer_tag: "O‘zbekiston shaharlari uchun model asosidagi AQI baholash.",
    footer_live_note: "API Ninjas va Open-Meteo ma’lumotlari asosida",
    no_best_times: "Keyingi 24 soatda alohida toza davrlar yo‘q.",
    health_good: [
      "Tashqi faoliyat deyarli hamma uchun xavfsiz.",
      "Senzitiv guruhlar odatdagidek harakat qilishi mumkin.",
      "Oyni biroz ochib xona havosini almashtiring."
    ],
    health_moderate: [
      "Tashqi faoliyat asosan xavfsiz.",
      "Senzitivlar juda uzun zo‘riqishdan saqlansin.",
      "Nisbatan toza soatlarda derazani oching."
    ],
    health_unhealthy: [
      "Uzoq va kuchli mashqlarni cheklang.",
      "Bolalar va sezgirlar imkon qadar ichkarida bo‘lsin.",
      "Tashqariga chiqsangiz niqob taqing."
    ],
    health_very_unhealthy: [
      "Imkon qadar tashqariga chiqmaslik kerak.",
      "Bolalar, keksalar va sezgirlar uyda qolishi zarur.",
      "Majbur bo‘lsangiz sifatli niqob taqing."
    ],
    health_hazardous: [
      "Uyda qoling, derazalarni mahkam yoping.",
      "Tashqi jismoniy faollikdan butunlay saqlaning.",
      "Imkon bo‘lsa filtr va niqoblardan foydalaning."
    ]
  },
  ru: {
    brand: "UzAirSense",
    mini_aqi: "ИAQ",
    section_current: "Текущее качество воздуха",
    label_city: "Город",
    label_updated: "Обновлено только что",
    msg_now_title: "Сейчас",
    msg_sensitive_title: "Чувствительные группы",
    msg_general_title: "Общая рекомендация",
    msg_mask_title: "Маска",
    section_best: "Лучшее время, чтобы дышать",
    section_best_hint: "Планируйте прогулки в эти более чистые окна.",
    section_health: "Что это значит для вас",
    section_trend_past: "Тренд за последние 24 часа",
    section_trend_past_hint: "Как менялся AQI за последние 24 часа.",
    section_trend_next: "Прогноз на следующие 24 часа",
    section_trend_next_hint: "Прогноз AQI на основе PM2.5, PM10 и погоды.",
    footer_tag: "Модельная оценка AQI для городов Узбекистана.",
    footer_live_note: "Данные API Ninjas и Open-Meteo",
    no_best_times: "В ближайшие 24 часа нет особо чистых периодов.",
    health_good: [
      "Улица безопасна почти для всех.",
      "Чувствительные люди могут вести обычный режим.",
      "Можно немного проветривать квартиру."
    ],
    health_moderate: [
      "В целом на улице безопасно.",
      "Чувствительным людям не перегружаться на улице.",
      "Проветривайте дом в более чистые часы."
    ],
    health_unhealthy: [
      "Ограничьте длительные или интенсивные нагрузки.",
      "Детям и чувствительным людям лучше быть дома.",
      "Используйте маску, если нужно выйти."
    ],
    health_very_unhealthy: [
      "По возможности избегайте улицы.",
      "Детям, пожилым и чувствительным людям лучше оставаться дома.",
      "Если выходите, используйте качественную маску."
    ],
    health_hazardous: [
      "Оставайтесь дома и держите окна закрытыми.",
      "Избегайте любой активности на улице.",
      "Используйте фильтры и маски, если есть возможность."
    ]
  }
};

function setLanguage(lang) {
  currentLang = lang;
  const dict = langStrings[lang] || langStrings.en;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    const value = dict[key] || langStrings.en[key] || key;
    el.textContent = value;
  });
  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.classList.toggle("lang-active", btn.getAttribute("data-lang-btn") === lang);
  });
}

function classifyAQI(aqi) {
  if (aqi <= 50) return { label: "Good", cls: "aqi-good", mini: "mini-good", badge: "badge-aqi-good", band: "good" };
  if (aqi <= 100) return { label: "Moderate", cls: "aqi-moderate", mini: "mini-moderate", badge: "badge-aqi-moderate", band: "moderate" };
  if (aqi <= 150) return { label: "Unhealthy for Sensitive Groups", cls: "aqi-unhealthy", mini: "mini-unhealthy", badge: "badge-aqi-unhealthy", band: "unhealthy" };
  if (aqi <= 200) return { label: "Unhealthy", cls: "aqi-very-unhealthy", mini: "mini-very-unhealthy", badge: "badge-aqi-very-unhealthy", band: "very-unhealthy" };
  return { label: "Hazardous", cls: "aqi-hazardous", mini: "mini-hazardous", badge: "badge-aqi-hazardous", band: "hazardous" };
}

function setLoading(isLoading) {
  document.querySelectorAll("[data-skeleton]").forEach(function (el) {
    if (isLoading) el.classList.add("is-loading");
    else el.classList.remove("is-loading");
  });
}

function buildHealthMessages(aqi) {
  const band = classifyAQI(aqi).band;
  const dict = langStrings[currentLang] || langStrings.en;
  let arr;
  if (band === "good") arr = dict.health_good;
  else if (band === "moderate") arr = dict.health_moderate;
  else if (band === "unhealthy") arr = dict.health_unhealthy;
  else if (band === "very-unhealthy") arr = dict.health_very_unhealthy;
  else arr = dict.health_hazardous;
  return arr || [];
}

function updateUI(data) {
  const city = data.city || "tashkent";
  const aqi = data.current_aqi || 0;
  const info = classifyAQI(aqi);

  const cityCap = city.charAt(0).toUpperCase() + city.slice(1);
  const cityNameEl = document.getElementById("city-name");
  const miniCityEl = document.getElementById("mini-city");
  const aqiNumberEl = document.getElementById("current-aqi-number");
  const aqiLabelEl = document.getElementById("current-aqi-label");
  const aqiDescEl = document.getElementById("current-aqi-desc");
  const miniAqiValueEl = document.getElementById("mini-aqi-value");
  const miniChip = document.getElementById("mini-aqi-chip");

  if (cityNameEl) cityNameEl.textContent = cityCap;
  if (miniCityEl) miniCityEl.textContent = cityCap;
  if (aqiNumberEl) aqiNumberEl.textContent = aqi;
  if (miniAqiValueEl) miniAqiValueEl.textContent = aqi;

  if (aqiLabelEl) {
    aqiLabelEl.textContent = info.label;
    aqiLabelEl.classList.remove("aqi-good", "aqi-moderate", "aqi-unhealthy", "aqi-very-unhealthy", "aqi-hazardous");
    aqiLabelEl.classList.add(info.cls);
  }

  if (miniChip) {
    miniChip.classList.remove("mini-good", "mini-moderate", "mini-unhealthy", "mini-very-unhealthy", "mini-hazardous");
    miniChip.classList.add(info.mini);
  }

  if (aqiDescEl) {
    const dict = langStrings[currentLang] || langStrings.en;
    let text;
    if (info.band === "good") text = dict.health_good[0];
    else if (info.band === "moderate") text = dict.health_moderate[0];
    else if (info.band === "unhealthy") text = dict.health_unhealthy[0];
    else if (info.band === "very-unhealthy") text = dict.health_very_unhealthy[0];
    else text = dict.health_hazardous[0];
    aqiDescEl.textContent = text;
  }

  const gpt = data.gpt_messages || {};
  const gNow = document.getElementById("gpt-now");
  const gSens = document.getElementById("gpt-sensitive");
  const gGen = document.getElementById("gpt-general");
  const gMask = document.getElementById("gpt-mask");
  if (gNow) gNow.textContent = gpt.now || "--";
  if (gSens) gSens.textContent = gpt.sensitive || "--";
  if (gGen) gGen.textContent = gpt.general || "--";
  if (gMask) gMask.textContent = gpt.mask || "--";

  const pollutants = data.pollutants || {};
  const listEl = document.getElementById("pollutant-list");
  if (listEl) {
    listEl.innerHTML = "";
    const mapping = ["PM2.5", "PM10", "NO2", "O3", "SO2", "CO"];
    mapping.forEach(function (key) {
      if (!pollutants[key]) return;
      const item = document.createElement("li");
      item.className = "pollutant-item";
      const nameRow = document.createElement("div");
      nameRow.className = "pollutant-name-row";
      const dot = document.createElement("span");
      dot.className = "pollutant-dot";
      const name = document.createElement("span");
      name.className = "pollutant-name";
      name.textContent = key;
      nameRow.appendChild(dot);
      nameRow.appendChild(name);
      const values = document.createElement("div");
      values.className = "pollutant-values";
      const v = document.createElement("span");
      v.className = "pollutant-value";
      v.textContent = pollutants[key].concentration.toFixed ? pollutants[key].concentration.toFixed(1) + " μg/m³" : pollutants[key].concentration + " μg/m³";
      const badge = document.createElement("span");
      badge.className = "pollutant-aqi-chip " + info.badge;
      badge.textContent = "AQI " + pollutants[key].aqi;
      values.appendChild(v);
      values.appendChild(badge);
      item.appendChild(nameRow);
      item.appendChild(values);
      listEl.appendChild(item);
    });
  }

  const bestWrap = document.getElementById("best-times-list");
  if (bestWrap) {
    bestWrap.innerHTML = "";
    const best = data.best_times || [];
    if (!best.length) {
      const span = document.createElement("span");
      span.className = "card-subtitle";
      span.textContent = (langStrings[currentLang] || langStrings.en).no_best_times;
      bestWrap.appendChild(span);
    } else {
      best.forEach(function (slot) {
        const chip = document.createElement("div");
        chip.className = "best-chip";
        const top = document.createElement("div");
        top.className = "best-time-main";
        const t = document.createElement("span");
        t.textContent = slot.time || "--";
        const aqiSpan = document.createElement("span");
        aqiSpan.className = "best-time-aqi";
        aqiSpan.textContent = "AQI " + slot.aqi;
        top.appendChild(t);
        top.appendChild(aqiSpan);
        const bottom = document.createElement("div");
        bottom.className = "best-time-label";
        bottom.textContent = classifyAQI(slot.aqi).label;
        chip.appendChild(top);
        chip.appendChild(bottom);
        bestWrap.appendChild(chip);
      });
    }
  }

  const healthSummary = document.getElementById("health-summary");
  const healthList = document.getElementById("health-list");
  const msgs = buildHealthMessages(aqi);
  if (healthSummary) {
    healthSummary.textContent = msgs[0] || "";
  }
  if (healthList) {
    healthList.innerHTML = "";
    msgs.forEach(function (m) {
      const li = document.createElement("li");
      li.className = "health-item";
      const dot = document.createElement("div");
      dot.className = "health-icon";
      const text = document.createElement("div");
      text.textContent = m;
      li.appendChild(dot);
      li.appendChild(text);
      healthList.appendChild(li);
    });
  }

  const trend = data.trend_24h || [];
  const forecast = data.forecast_24h || [];
  drawCharts(trend, forecast);
}

function drawCharts(trend, forecast) {
  const ctxTrend = document.getElementById("trend-chart");
  const ctxForecast = document.getElementById("forecast-chart");
  if (!ctxTrend || !ctxForecast) return;

  const labelsPast = trend.map(function (_, i) {
    return i + 1;
  });
  const labelsNext = forecast.map(function (_, i) {
    return i + 1;
  });

  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          label: function (ctx) {
            return "AQI " + ctx.parsed.y;
          }
        }
      }
    },
    interaction: {
      mode: "index",
      intersect: false
    },
    scales: {
      x: {
        grid: {
          color: "rgba(148,163,184,0.15)"
        },
        ticks: {
          color: "rgba(148,163,184,0.75)",
          font: { size: 10 }
        }
      },
      y: {
        grid: {
          color: "rgba(148,163,184,0.18)"
        },
        ticks: {
          color: "rgba(148,163,184,0.75)",
          font: { size: 10 }
        },
        suggestedMin: 0
      }
    }
  };

  if (trendChart) trendChart.destroy();
  trendChart = new Chart(ctxTrend.getContext("2d"), {
    type: "line",
    data: {
      labels: labelsPast,
      datasets: [
        {
          data: trend,
          borderColor: "#36c3ff",
          backgroundColor: "rgba(56,189,248,0.18)",
          borderWidth: 2,
          tension: 0.38,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 3
        }
      ]
    },
    options: baseOptions
  });

  if (forecastChart) forecastChart.destroy();
  forecastChart = new Chart(ctxForecast.getContext("2d"), {
    type: "line",
    data: {
      labels: labelsNext,
      datasets: [
        {
          data: forecast,
          borderColor: "#22c55e",
          backgroundColor: "rgba(34,197,94,0.13)",
          borderWidth: 2,
          tension: 0.38,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 3
        }
      ]
    },
    options: baseOptions
  });
}

async function loadAQI() {
  try {
    setLoading(true);
    const res = await fetch(API_URL);
    const data = await res.json();
    setLoading(false);
    updateUI(data);
  } catch (e) {
    console.error(e);
    setLoading(false);
  }
}

function setupLanguageButtons() {
  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const lang = btn.getAttribute("data-lang-btn");
      setLanguage(lang);
      loadAQI();
    });
  });
}

function setupModeToggle() {
  const toggle = document.getElementById("mode-toggle");
  const icon = document.getElementById("mode-icon");
  if (!toggle || !icon) return;
  toggle.addEventListener("click", function () {
    const body = document.body;
    const isDark = body.classList.contains("theme-dark");
    if (isDark) {
      body.classList.remove("theme-dark");
      body.classList.add("theme-light");
      icon.textContent = "☀️";
    } else {
      body.classList.remove("theme-light");
      body.classList.add("theme-dark");
      icon.textContent = "🌙";
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setLanguage("en");
  setupLanguageButtons();
  setupModeToggle();
  loadAQI();
});
