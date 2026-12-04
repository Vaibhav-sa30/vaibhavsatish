const required = ["POSTHOG_PERSONAL_API_KEY", "POSTHOG_PROJECT_ID", "RESEND_API_KEY", "REPORT_TO_EMAIL", "REPORT_FROM_EMAIL"];
for (const key of required) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}

const POSTHOG_HOST = process.env.POSTHOG_HOST || "https://eu.posthog.com";
const projectId = process.env.POSTHOG_PROJECT_ID;
const auth = `Bearer ${process.env.POSTHOG_PERSONAL_API_KEY}`;

function yesterdayInIndia() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
  const day = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) - 1));
  const y = day.getUTCFullYear(), m = String(day.getUTCMonth() + 1).padStart(2, "0"), d = String(day.getUTCDate()).padStart(2, "0");
  // India is UTC+05:30. These are the UTC boundaries of the previous IST day.
  const start = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), -5, -30));
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
  return { label: `${y}-${m}-${d}`, start: start.toISOString().replace("T", " ").replace("Z", ""), end: end.toISOString().replace("T", " ").replace("Z", "") };
}

const range = yesterdayInIndia();
const where = `timestamp >= toDateTime('${range.start}') AND timestamp < toDateTime('${range.end}')`;

async function query(name, sql) {
  const response = await fetch(`${POSTHOG_HOST}/api/projects/${projectId}/query/`, {
    method: "POST",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: JSON.stringify({ query: { kind: "HogQLQuery", query: sql, name } })
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(`PostHog query failed (${response.status}): ${JSON.stringify(payload)}`);
  return payload.results || [];
}

const [overview, pages, sources, clicks, keyClicks, timeOnPage] = await Promise.all([
  query("daily overview", `SELECT countIf(event = '$pageview') AS pageviews, uniqExactIf(distinct_id, event = '$pageview') AS visitors, countIf(event = 'outbound_link_clicked') AS outbound_clicks FROM events WHERE ${where}`),
  query("top pages", `SELECT properties.$pathname AS path, count() AS views, uniqExact(distinct_id) AS visitors FROM events WHERE event = '$pageview' AND ${where} GROUP BY path ORDER BY views DESC LIMIT 8`),
  query("traffic sources", `SELECT properties.$referring_domain AS source, count() AS views FROM events WHERE event = '$pageview' AND ${where} GROUP BY source ORDER BY views DESC LIMIT 8`),
  query("outbound links", `SELECT properties.link_text AS label, properties.link_domain AS domain, properties.link_url AS url, count() AS clicks FROM events WHERE event = 'outbound_link_clicked' AND ${where} GROUP BY label, domain, url ORDER BY clicks DESC LIMIT 10`),
  query("important clicks", `SELECT event, count() AS clicks FROM events WHERE event IN ('cv_clicked','linkedin_clicked','substack_clicked','github_clicked') AND ${where} GROUP BY event ORDER BY clicks DESC`),
  query("average time on page", `SELECT properties.$prev_pageview_pathname AS path, round(avg(properties.$prev_pageview_duration), 1) AS avg_seconds FROM events WHERE event = '$pageleave' AND properties.$prev_pageview_duration IS NOT NULL AND ${where} GROUP BY path ORDER BY avg_seconds DESC LIMIT 8`)
]);

const [summary = [0, 0, 0]] = overview;
const [pageviews, visitors, outboundClicks] = summary.map(Number);
const rows = list => list.map(row => row || []);
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const table = (headers, data) => data.length
  ? `<table style="width:100%;border-collapse:collapse;margin:8px 0 20px"><thead><tr>${headers.map(h => `<th align="left" style="padding:9px;border-bottom:1px solid #ddd;color:#555">${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${data.map(row => `<tr>${row.map(cell => `<td style="padding:9px;border-bottom:1px solid #eee;vertical-align:top">${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
  : '<p style="color:#777">No recorded activity.</p>';

const pageRows = rows(pages).map(([path, views, users]) => [path || "/", views, users]);
const sourceRows = rows(sources).map(([source, views]) => [source || "Direct / unknown", views]);
const clickRows = rows(clicks).map(([label, domain, url, count]) => [label || "(unlabelled)", domain || "", url || "", count]);
const keyRows = rows(keyClicks).map(([event, count]) => [String(event).replace("_clicked", "").replaceAll("_", " "), count]);
const timeRows = rows(timeOnPage).map(([path, seconds]) => [path || "/", String(seconds) + "s"]);

const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#222;max-width:720px;margin:auto;padding:24px">
  <h1 style="font-size:22px">Portfolio traffic — ${range.label}</h1>
  <p style="color:#666">Daily summary for vaibhavsatish-research.vercel.app (India time, IST).</p>
  <div style="display:flex;gap:12px;flex-wrap:wrap">
    ${[["Unique visitors",visitors],["Page views",pageviews],["Outbound clicks",outboundClicks]].map(([label,value]) => `<div style="background:#f4f5f6;border-radius:8px;padding:16px;min-width:140px"><div style="font-size:12px;color:#666">${label}</div><div style="font-size:28px;font-weight:bold">${value}</div></div>`).join("")}
  </div>
  <h2 style="font-size:17px;margin-top:28px">Most viewed pages</h2>${table(["Page","Views","Visitors"],pageRows)}
  <h2 style="font-size:17px">Average time on page</h2>${table(["Page","Average engaged time"],timeRows)}
  <h2 style="font-size:17px">Traffic sources</h2>${table(["Referrer","Page views"],sourceRows)}
  <h2 style="font-size:17px">Important link clicks</h2>${table(["Event","Clicks"],keyRows)}
  <h2 style="font-size:17px">Outbound links</h2>${table(["Link","Domain","Destination","Clicks"],clickRows)}
  <p style="font-size:12px;color:#888;margin-top:28px">Aggregate analytics only. No visitor names, email addresses, or IP addresses are included. This report is generated automatically from PostHog.</p>
</body></html>`;

const response = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    from: process.env.REPORT_FROM_EMAIL,
    to: [process.env.REPORT_TO_EMAIL],
    subject: `Portfolio traffic summary — ${range.label}`,
    html
  })
});
const result = await response.json();
if (!response.ok) throw new Error(`Resend email failed (${response.status}): ${JSON.stringify(result)}`);
console.log(`Sent daily report for ${range.label}. Resend id: ${result.id}`);
