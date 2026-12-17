import assert from "node:assert/strict";

const day = 86400000;
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const weekDates = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const range = (start, end) => date.formatRange(new Date(start), new Date(end));
const number = value => value.toLocaleString("en-US");
const total = week => week.firstSeen + week.returning;
const percent = (part, whole) => (100 * part / whole).toFixed(1);
const average = month => month.requests / month.active;
const change = (value, before) => ((value / before - 1) * 100);
const signed = value => new Intl.NumberFormat("en-US", { signDisplay: "exceptZero", maximumFractionDigits: 1 }).format(value);

function validate({ weekly, months, measurementPeriod }) {
  const count = n => Number.isSafeInteger(n) && n >= 0;
  assert.ok(weekly.length && months.length >= 3, "Need weekly history and three comparable periods for repeat use");
  for (const [i, week] of weekly.entries()) {
    assert.ok(count(week.firstSeen) && count(week.returning) && total(week) > 0, "Invalid installation counts");
    const previous = i ? Date.parse(weekly[i - 1].end) : Date.parse(measurementPeriod.start) - day;
    assert.equal(Date.parse(week.end), previous + 7 * day, "Weekly periods must be consecutive");
  }
  for (const [i, m] of months.entries()) {
    const previous = months[i - 1];
    assert.ok(m.start.endsWith("-01") && m.end.slice(0, 8) === m.start.slice(0, 8) &&
      m.end.slice(-2) === months[0].end.slice(-2) && m.end <= m.calendarEnd &&
      m.calendarEnd.slice(0, 8) === m.start.slice(0, 8), "Use equal opening days of each month");
    assert.ok(count(m.active) && m.active > 0 && count(m.requests) && m.requests >= m.active &&
      count(m.calendarRequests) && m.calendarRequests >= m.requests, "Invalid request counts");
    if (m.end === m.calendarEnd) assert.equal(m.requests, m.calendarRequests);
    if (previous) {
      assert.equal(Date.parse(previous.calendarEnd) + day, Date.parse(m.start));
      assert.ok(count(m.retained) && m.retained <= Math.min(m.active, previous.active), "Invalid repeat count");
    }
  }
  assert.equal(weekly.at(-1).end, measurementPeriod.end);
  assert.equal(months.at(-1).calendarEnd, measurementPeriod.end);
}

export function renderHarnessUsage(data, escapeHtml) {
  validate(data);
  const { weekly, months, definitions } = data;
  const [base, prior, current] = months.slice(-3);
  const repeat = 100 * current.retained / prior.active;
  const priorRepeat = 100 * prior.retained / base.active;
  const days = Number(current.end.slice(-2));
  const year = current.end.slice(0, 4);
  const reportingPeriod = `${range(current.start, current.end)}, ${year}`;
  const comparisonPeriod = `${range(prior.start, prior.end)}, ${prior.end.slice(0, 4)}`;
  const metrics = [
    [number(current.active), "Active installations", change(current.active, prior.active), number(prior.active)],
    [number(current.requests), "Requests sent", change(current.requests, prior.requests), number(prior.requests)],
    [repeat.toFixed(1) + "%", "Repeat use", repeat - priorRepeat, priorRepeat.toFixed(1) + "%", " percentage points"],
    [average(current).toFixed(2), "Requests per installation", change(average(current), average(prior)), average(prior).toFixed(2)]
  ].map(([value, label, delta, previous, unit = "%"]) =>
    `<li><strong>${value}</strong><span>${label}<br>${reportingPeriod}</span><small><b>${signed(delta)}${unit}</b><br>vs. ${previous} for ${comparisonPeriod}</small></li>`).join("");

  const peak = Math.max(...weekly.map(total));
  const weeks = weekly.map(w => {
    const end = new Date(w.end);
    const start = new Date(end.getTime() - 6 * day);
    const period = weekDates.formatRange(start, end).replace(/\s*–\s*/g, "–");
    const tick = start.getUTCMonth() === end.getUTCMonth()
      ? `${date.format(start).replace(" ", "<br> ")}–${end.getUTCDate()}`
      : `${date.format(start)}–<br>${date.format(end)}`;
    const summary = `${period} · ${number(total(w))} active installations`;
    const breakdown = `${number(w.returning)} returning · ${number(w.firstSeen)} first seen`;
    return `<label class="harness-week">
      <input type="radio" name="harness-week" aria-label="${summary} · ${breakdown}"${w === weekly.at(-1) ? " checked" : ""}>
      <span class="harness-column" aria-hidden="true">
        <b>${total(w)}</b>
        <span class="harness-new" style="--share:${percent(w.firstSeen, peak)}%"></span>
        <span class="harness-return" style="--share:${percent(w.returning, peak)}%"></span>
      </span>
      <span class="harness-tick" aria-hidden="true">${tick}</span>
      <span class="harness-reading" aria-hidden="true"><b>${summary}</b><br>${breakdown}</span>
    </label>`;
  }).join("");

  function requestBars(calendar) {
    const key = calendar ? "calendarRequests" : "requests";
    const max = Math.max(...months.map(m => m[key]));
    return `<ol class="harness-requests">${months.map(m => `<li>
      <span>${range(m.start, calendar ? m.calendarEnd : m.end)}</span><strong>${number(m[key])}</strong>
      <span class="harness-track"><span style="width:${percent(m[key], max)}%"></span></span>
    </li>`).join("")}</ol>`;
  }

  return `<div class="hub-heading">
    <p class="home-kicker">${reportingPeriod} compared with ${comparisonPeriod}</p>
    <h2 id="harness-usage-heading">Harness adoption and usage</h2>
    <p>We use Harness activity logs to count requests and active installations. These logs don’t include your prompts or the responses you receive. Read the <a href="/developer-apis/harness-privacy.html">TritonAI Harness Privacy Statement</a>.</p>
  </div>
  <ul class="gateway-usage-metrics">${metrics}</ul>
  <div class="gateway-usage-trend harness-charts">
    <div>
      <h3 id="harness-weeks-heading">Weekly active installations</h3>
      <ul class="gateway-usage-legend"><li><span class="harness-return"></span>Returning</li><li><span class="harness-new"></span>First seen</li><li class="harness-hint">Select a week for details</li></ul>
      <div class="harness-weeks" role="radiogroup" aria-labelledby="harness-weeks-heading">${weeks}</div>
    </div>
    <div>
      <h3 id="harness-months-heading">Monthly requests</h3>
      <div class="harness-period" role="radiogroup" aria-labelledby="harness-months-heading">
        <label><input type="radio" name="harness-period" checked><span>Days 1–${days}</span></label>
        <label><input type="radio" name="harness-period"><span>Calendar totals</span></label>
      </div>
      <div class="harness-matched">${requestBars(false)}<p>Each bar covers the first ${days} days of the month.</p></div>
      <div class="harness-calendar">${requestBars(true)}<p>Calendar totals include activity through ${date.format(new Date(current.calendarEnd))}, ${year}.</p></div>
    </div>
  </div>
  <div class="harness-method">
    <h3>How we count activity</h3>
    <p>${escapeHtml(definitions.active)}</p>
    <p>Of the ${number(prior.active)} installations active ${range(prior.start, prior.end)}, ${number(current.retained)} also sent a request ${range(current.start, current.end)}. That gives a repeat use rate of ${repeat.toFixed(1)}%.</p>
    <p>${escapeHtml(definitions.firstSeen)} ${escapeHtml(definitions.requests)}</p>
    <p>UC San Diego collects these counts through Plausible. All dates use Pacific time.</p>
  </div>`;
}
