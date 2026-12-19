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
    const language = code => document.getElementById(code).click();
    const text = selector => document.querySelector(selector).textContent;
    function fillPanel(id, values) {
      const fields = document.querySelectorAll("#" + id + " .grid input, #" + id + " .grid select");
      check(fields.length === values.length, id + " field count");
      fields.forEach((field, index) => field.value = values[index]);
      fields[0].dispatchEvent(new Event("input", { bubbles: true }));
    }
    language("en");
    check(document.documentElement.lang === "en", "English page language");
    check(text("#cards").includes("Check Exchange rate"), "Missing exchange rate in English");
    check(tabs.map(t => t.textContent).join("/") === "Quotes/Electrical/Energy/BCER/Maintenance/Finance/Links", "English navigation");
    fillQuote(0, ["A", 100, 1, 25000, 0, 0, 0, 1]);
    check(winners().length === 2 && text("#summary").includes("2,500,000"), "English quote totals");
    fillPanel("dien", [1, 0, 2, 200, 1, 100, 1, 0]);
    fillPanel("nang-luong", [5, 3, 1000, 2000, 8000000]);
    fillPanel("bcer", [1.5, 2, 1000, 0.5]);
    check(text("#bcer .results").includes("whole number"), "Invalid headcount");
    fillPanel("bcer", [10, 2, 1000, 0.5]);
    fillPanel("bao-tri", ["Bảo trì", "2028-01-31", 1, 2]);
    fillPanel("tai-chinh", [100, 80, 20, 2, 0]);
    fillPanel("lien-ket", ["Điện", "https://example.org/?key=demo"]);
    check(text("#lien-ket .results").includes("public HTTPS"), "Reject query parameters");
    fillPanel("lien-ket", ["Điện", "https://example.org"]);
    for (const id of ["bao-tri", "lien-ket"])
      document.querySelector("#" + id + " > button").click();
    const examples = [
      ["dien", "Load current", "Dòng tải", "10 A", "10 A"],
      ["nang-luong", "Simple payback", "Hoàn vốn", "2 years", "2 năm"],
      ["bcer", "Expected annual cost", "Kỳ vọng/năm", "10,000", "10.000"],
      ["bao-tri", "Next due date", "Kỳ tiếp theo", "29/2/2028", "29/2/2028"],
      ["tai-chinh", "Incremental NPV", "NPV gia tăng", "20 ₫", "20 ₫"],
      ["lien-ket", "Destination domain", "Tên miền đích", "example.org", "example.org"]
    ];
    for (const code of ["en", "vi", "en", "vi"]) {
      language(code);
      const en = code === "en";
      for (const [id, keyEn, keyVi, valueEn, valueVi] of examples) {
        const result = text("#" + id + " .results");
        check(result.includes(en ? keyEn : keyVi) && result.includes(en ? valueEn : valueVi), id + " " + code);
      }
      check(text("#lien-ket a") === "Điện · example.org", "Never translate user bookmarks");
      check(text("#bao-tri .results:last-child span").startsWith("Bảo trì · "), "Equipment ID preserved");
      check(document.querySelectorAll("#bao-tri .results:last-child button").length === 1, "No duplicate PM rows");
      check(winners().length === 2 && text("#summary").includes(en ? "2,500,000" : "2.500.000"), "Quote selection retained");
    }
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
  console.log("Bilingual checks passed for all seven tools, including five quote ranking cases.");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
