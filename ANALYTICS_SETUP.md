# Portfolio analytics and daily email report

This repository uses PostHog EU for privacy-conscious traffic analytics and GitHub Actions + Resend for a daily email digest.

## 1. Create the PostHog project

1. Create a PostHog Cloud project and choose **EU hosting (Frankfurt)**.
2. In Project Settings, copy the **Project API key** (public project token) and replace `YOUR_POSTHOG_PROJECT_TOKEN` in `js/analytics.js`.
3. Keep the project token in the browser code only. It is designed to be public.
4. The analytics script uses the EU ingestion host, disables autocapture and session recordings, respects Do Not Track, and stores the anonymous identifier in local storage.

## 2. Create a PostHog personal API key

1. In PostHog user settings, create a personal API key with **Query Read** (`query:read`) permission for this project.
2. Do not put this key in `js/analytics.js` or commit it to GitHub. It is only used by the scheduled server-side report.

## 3. Set up Resend

1. Create a Resend account and an API key.
2. Verify a sending domain you control and use an address on that domain as the sender. Resend's onboarding test sender is restricted to verified/test recipients and is not a permanent production sender.
3. Keep the API key private.

## 4. Add GitHub Actions repository secrets

Open GitHub → repository **Settings → Secrets and variables → Actions → New repository secret**. Add:

| Secret | Value |
|---|---|
| `POSTHOG_PROJECT_ID` | Numeric project ID from PostHog Project Settings |
| `POSTHOG_PERSONAL_API_KEY` | Personal API key with `query:read` |
| `RESEND_API_KEY` | Resend API key |
| `REPORT_TO_EMAIL` | Email address that should receive the report |
| `REPORT_FROM_EMAIL` | Verified sender, e.g. `Portfolio Analytics <reports@yourdomain.com>` |

No secrets belong in the source code.

## 5. Deploy and test

1. Commit/push the changes so Vercel deploys the updated static site.
2. Visit several pages and click a few external links. In PostHog, confirm that `$pageview` and `outbound_link_clicked` events arrive.
3. In GitHub → Actions → **Daily portfolio traffic email**, select **Run workflow** to send a test report immediately.
4. If the workflow succeeds, the scheduled report will run daily at 09:00 India Standard Time and summarize the previous IST calendar day.

The report includes unique visitors, page views, average time on page (from pageleave events), outbound clicks, top pages, referring domains, and clicks on CV, LinkedIn, Substack, and GitHub links. It does not identify individual visitors or include IP addresses.

## Notes

- PostHog's EU project stores analytics in its EU region. There is no India region choice in the PostHog Cloud setup shown here.
- The browser project token is public by design; the personal API key and Resend key are secrets.
- GitHub Actions scheduled workflows use UTC. The cron expression `30 3 * * *` corresponds to 09:00 IST.
- Session replay is deliberately disabled in this implementation. It is unnecessary for the daily summary and can capture more detailed behavioural data than this report needs.
- Time spent per page is not included in this first version. Add it only after validating the basic event pipeline.
