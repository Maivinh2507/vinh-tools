// Run with node browser-check.cjs. Set CHROME to a Chrome/Chromium executable if needed.
const { execFileSync } = require("node:child_process");
const { mkdtempSync, readFileSync, writeFileSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");

function checkPage() {
  const check = (condition, label) => {
    if (!condition) throw new Error(label);
  };
  try {
    const tabs = [...document.querySelectorAll("nav button")];
    check(tabs.length === 7, "Expected seven tools");
    const quotes = [...document.querySelectorAll("#cards article")];
    check(quotes.length === 2, "Expected two empty quotes");
    function fillQuote(index, values) {
      const fields = quotes[index].querySelectorAll("input,select");
      values.forEach((value, i) => {
        if (fields[i].tagName === "SELECT") fields[i].selectedIndex = value;
        else fields[i].value = value;
      });
      fields[0].dispatchEvent(new Event("input", { bubbles: true }));
    }
    const winners = () => [...document.querySelectorAll("#cards .best")];
    fillQuote(0, ["A", 100, 1, 25000, 0, 0, 0, 1]);
    fillQuote(1, ["B", 2400000, 0, "", 0, "", 0, 1]);
    check(winners().length === 0, "Missing fee counted as zero");
    fillQuote(1, ["B", 2400000, 0, "", 0, 0, 0, 2]);
    check(winners().length === 0, "Rejected quote was ranked");
    fillQuote(1, ["B", 2400000, 0, "", 0, 0, 0, 1]);
    check(winners().length === 1 && winners()[0] === quotes[1], "Currency conversion or zero fee");
    fillQuote(1, ["B", 2400000, 0, "", 100000, 0, 0, 1]);
    check(winners().length === 2, "Equal bids should tie");
    fillQuote(0, ["A", 100, 1, "", 0, 0, 0, 1]);
    check(winners().length === 0, "Stale ranking after exchange rate removed");
    document.title = "VT_CHECK_OK";
  } catch (error) {
    document.title = "Failure - " + error.message;
  }
}

const dir = mkdtempSync(join(tmpdir(), "vt-check-"));
try {
  const file = join(dir, "check.html");
  const html = readFileSync(join(__dirname, "index.html"), "utf8");
  writeFileSync(file, html.replace("</body>", "<script>(" + checkPage.toString() + ")()</script></body>"));
  const dom = execFileSync(process.env.CHROME || "google-chrome", [
    "--headless", "--disable-background-networking", "--disable-extensions",
    "--user-data-dir=" + join(dir, "profile"), "--dump-dom", pathToFileURL(file).href
  ], { encoding: "utf8", timeout: 30000 });
  const title = dom.match(/<title>(.*?)<\/title>/)?.[1];
  if (title !== "VT_CHECK_OK") throw new Error(title || "Browser check did not finish");
  console.log("Seven tools loaded. Five quote ranking checks passed.");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
