# Vinh Tools · Open Engineering Toolkit

**How much is an air leak costing you?** Open a worked example, change one number and compare the result. All eleven tools run in a browser, with no sign-up, tracking scripts or paid API. Switch between English and Tiếng Việt without losing entries.

| Try a fictional scenario | Change one input | Check the result |
| --- | --- | --- |
| [Compressed air](https://vinh-tools-5y6nhq.heyweb.page/?lang=en&example=cda#cda) · [Khí nén](https://vinh-tools-5y6nhq.heyweb.page/?lang=vi&example=cda#cda) | Halve the leak from 0.5 to 0.25 m³/min | Estimated annual loss falls from 12 to 6 million VND |
| [Solar](https://vinh-tools-5y6nhq.heyweb.page/?lang=en&example=solar#solar) · [Điện mặt trời](https://vinh-tools-5y6nhq.heyweb.page/?lang=vi&example=solar#solar) | Increase self-consumption from 75% to 90% | Avoided purchases rise from 180 to 216 million VND/year |
| [Reliability](https://vinh-tools-5y6nhq.heyweb.page/?lang=en&example=reliability#reliability) · [Độ tin cậy](https://vinh-tools-5y6nhq.heyweb.page/?lang=vi&example=reliability#reliability) | Cut downtime from 12 to 8 hours in 480 | Availability rises from 97.5% to about 98.33% |

**Góp ý / Feedback** — [Tell us what worked or where you got stuck](https://github.com/Maivinh2507/vinh-tools/issues/new?template=feedback.md). Which input was unclear? Can you reproduce a different result with fictional values? Public issues require a GitHub account. Never include workplace data or personal details.

**Thử nhanh** — Mở Khí nén ở bảng trên và giảm lưu lượng rò một nửa. Kết quả dự kiến giảm từ 12 xuống 6 triệu đồng/năm. [Gửi góp ý bằng tiếng Việt](https://github.com/Maivinh2507/vinh-tools/issues/new?template=feedback.md) với số liệu giả định. Nội dung góp ý sẽ công khai.

## Where the solar energy goes

```mermaid
pie showData
    title Example annual AC generation (kWh)
    "Used on site" : 90000
    "Not consumed on site" : 30000
```

Only the 90,000 kWh used on site offsets purchases in this example. The model assigns no revenue to the rest.

[Live demo](https://vinh-tools-5y6nhq.heyweb.page/) · [Latest release](https://github.com/Maivinh2507/vinh-tools/releases/latest) · [Test runs](https://github.com/Maivinh2507/vinh-tools/actions)

**Run locally** — Download index.html, open it in a modern browser and choose a tab. No build, account, API key or internet connection is needed. Use Print to save a local PDF before reloading. The app has no database, analytics or automatic saving.

**Cách dùng** — Mở index.html bằng Edge hoặc Chrome, chọn Tiếng Việt hoặc English, chọn công cụ và nhập dữ liệu giả định. Tải lại trang sẽ mất nội dung. Không nhập bí mật hoặc dữ liệu nội bộ.

Vietnamese is the default unless the link specifies English. Reloading a demo restores its fictional values. Numeric results use the selected locale. Dates use day/month/year in both languages. Currency units do not change. Native controls such as date pickers follow browser settings.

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
| Khí nén | Compressed air loss estimate. |
| HVAC | Water-side cooling load and chiller COP. |
| Điện mặt trời | Net generation and avoided purchases. |
| Độ tin cậy | MTBF, MTTR and observed availability for one asset. |

These estimates cannot establish electrical safety, equipment suitability or compliance. Verify inputs and results independently before making decisions.


## Utilities · Tiện ích

Use synthetic inputs in the order shown. All prices are VND. These estimates do not size equipment or establish export rights.

| Tool | Formula | Example |
| --- | --- | --- |
| [Compressed air](https://vinh-tools-5y6nhq.heyweb.page/#cda) | Free-air leak rate × 60 × pressurized hours × specific energy | 0.5 m³/min × 60 × 2,000 h × 0.1 kWh/m³ = 6,000 kWh. At 2,000 VND/kWh the estimated annual cost is 12 million VND. |
| [HVAC](https://vinh-tools-5y6nhq.heyweb.page/#hvac) | Plain water flow (m³/h) × return minus supply (K) × 4.186 / 3.6 | 36 m³/h, 7 °C supply and 12 °C return yield 209.3 kW cooling. With 50 kW electrical input the chiller COP is 4.186. |
| [Solar](https://vinh-tools-5y6nhq.heyweb.page/#solar) | DC capacity × net AC yield × on-site share × avoided tariff | 100 kWp × 1,200 kWh/kWp/year × 75% × 2,000 VND/kWh = 180 million VND/year. No export revenue assumed. |

**Nhập thử** — Khí nén (0,5 · 0,1 · 2000 · 2000), HVAC (36 · 7 · 12 · 50), điện mặt trời (100 · 1200 · 75 · 2000). Dùng dấu thập phân theo trình duyệt.

## Reliability · Độ tin cậy

Use one repairable asset initially in service. Exclude scheduled maintenance and count non-overlapping failure outages within the required service window. One failure may still be open. This is an observed period summary, not a forecast or a safety assessment.

| Metric | Formula | Synthetic example |
| --- | --- | --- |
| Uptime | Required hours − unplanned downtime | 480 − 12 = 468 h |
| MTBF | Uptime / failures | 468 / 4 = 117 h |
| MTTR | Active repair hours of completed restorations / completed restorations | 8 / 4 = 2 h |
| Observed availability | Uptime / required hours | 468 / 480 = 97.5% |

Waiting for spares counts against availability. It is excluded from active repair time, so MTBF / (MTBF + MTTR) need not equal observed availability. Zero failures or zero completed repairs leave the corresponding mean undefined.

**Ví dụ** — Nhập 480, 12, 4, 4, 8 theo thứ tự. Kết quả là 117 giờ giữa các sự cố, 2 giờ sửa trung bình và độ sẵn sàng 97,5%. Nếu còn một sự cố mở, chỉ nhập thời gian sửa trực tiếp của các lần đã hoàn tất.

## Development

Run `node tests.cjs` from the project root with Node.js 20+ and full ICU. No dependency installation. Run `node browser-check.cjs` with Google Chrome installed (or set CHROME to the executable path) for ranking, validation and language-switch checks in both languages. For manual review, compare two synthetic quotes, leave one fee blank and confirm ranking is withheld. Then enter zero, confirm both bids and verify the cheaper total. Reload to check that entries disappear.

See [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md). Released under the [MIT license](LICENSE).
