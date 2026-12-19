# Vinh Tools · Open Engineering Toolkit

Seven small tools for maintenance and facility planners. Compare delivered costs, estimate electricity savings or plan a preventive maintenance cycle directly in a browser. Switch between **Tiếng Việt** and **English** in all seven tools without losing entries. All examples are synthetic.

[Live demo](https://vinh-tools-5y6nhq.heyweb.page/) · [Latest release](https://github.com/Maivinh2507/vinh-tools/releases/latest) · [Test runs](https://github.com/Maivinh2507/vinh-tools/actions)

**Run locally** — Download index.html, open it in a modern browser and choose a tab. No build, account, API key or internet connection is needed. Use Print to save a local PDF before reloading. The app has no database, analytics or automatic saving.

**Cách dùng** — Mở index.html bằng Edge hoặc Chrome, chọn Tiếng Việt hoặc English, chọn công cụ và nhập dữ liệu giả định. Tải lại trang sẽ mất nội dung. Không nhập bí mật hoặc dữ liệu nội bộ.

Vietnamese is the default on reload. Numeric results use the selected locale. Dates use day/month/year in both languages. Currency units do not change. Native controls such as date pickers follow browser settings.

## Try a calculation

Choose Năng lượng. Enter 5 kW before, 3 kW after, 1,000 hours/year, 2,000 VND/kWh and 8,000,000 VND capital cost. The annual saving is 2,000 kWh or 4,000,000 VND. Simple payback is two years, assuming identical hours and a flat tariff.

| Tab | Model and limits |
| --- | --- |
| Báo giá | Convert the lot price to VND and add incremental charges once. Use zero for included costs. Blank costs or unconfirmed technical acceptance exclude a bid from ranking. |
| Điện | Steady sinusoidal AC with lagging power factor. P = kVI cosφ, k = 1 or √3 for balanced three-phase. Approximate drop = mIL(R cosφ + X sinφ), m = 2 or √3, L in one-way km. |
| Năng lượng | Annual savings = load reduction × hours × flat tariff. |
| BCER | Expected annual overtime cost = people × lost hours per person × rate × events/year. One scenario only. Do not sum shared event frequencies. |
| Bảo trì | Calendar months from a fixed anchor day, capped at month end. No reminders. |
| Tài chính | Constant year-end savings. TCO excludes discounting. ROI spans the whole period. NPV deducts initial cost and ignores taxes and resale. |
| Liên kết | Temporary HTTPS bookmarks. Following a link contacts the external destination. |

These estimates cannot establish electrical safety, equipment suitability or compliance. Verify inputs and results independently before making decisions.

## Development

Run `node tests.cjs` from the project root with Node.js 20+ and full ICU. No dependency installation. Run `node browser-check.cjs` with Google Chrome installed (or set CHROME to the executable path) for ranking, validation and language-switch checks in both languages. For manual review, compare two synthetic quotes, leave one fee blank and confirm ranking is withheld. Then enter zero, confirm both bids and verify the cheaper total. Reload to check that entries disappear.

See [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md). Released under the [MIT license](LICENSE).
