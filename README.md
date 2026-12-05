# dodo-storingen

Prototype for a DODO outage dashboard and its generated `data.json`.

## Refresh rate

The GitHub Actions workflow in `.github/workflows/cron.yml` runs at most every 5 minutes:

```yaml
schedule:
  - cron: "*/5 * * * *"
```

GitHub scheduled workflows do not provide a reliable 30-second update interval, and a scheduled run can start later than its requested time when GitHub is busy. Browser refreshes more often than every 5 minutes therefore cannot produce newer generated data; they only create more requests for the same files.

Use a refresh interval of at least 5 minutes for the page or any client reading `data.json`. If faster updates are needed later, the data collection path must change to a long-running service or a push-based update; changing only the browser timer cannot make the GitHub Action run more often.
