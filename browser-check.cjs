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
    const legacy = document.querySelector("header small").textContent.includes("v0.2.0");
    const utilities = !/v0\.[23]\./.test(document.querySelector("header small").textContent);
    check(tabs.length === (legacy ? 7 : utilities ? 11 : 8), "Unexpected tool count");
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
    check(tabs.map(t => t.textContent).join("/") === "Quotes/Electrical/Energy/BCER/Maintenance/Finance/Links" + (legacy ? "" : "/Reliability") + (utilities ? "/Compressed air/HVAC/Solar" : ""), "English navigation");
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
    if (!legacy) {
      const expectReliability = (values, ...parts) => {
        fillPanel("reliability", values);
        const result = text("#reliability .results");
        for (const part of parts)
          check(result.includes(part), "Reliability " + values + " expected " + part);
      };
      language("en");
      expectReliability([480,12,4,4,8], "468 h", "117 h", "2 h", "97.5 %");
      expectReliability([480,12,4,3,6], "117 h", "2 h", "One failure remains open");
      expectReliability([480,0,0,0,0], "No failures observed", "No completed restorations", "100 %");
      expectReliability([24,24,1,0,0], "No completed restorations", "0 %");
      expectReliability([24,0,1,1,0], "Verify recording precision");
      expectReliability([10,1,1,1,2], "completed repair time");
      expectReliability([10,1,0,0,0], "without a failure");
      expectReliability([10,1,1,2,0], "one restoration");
      expectReliability([10,1,2,0,0], "one restoration");
      expectReliability([10,1,1.5,1,1], "whole numbers");
      expectReliability([10,11,1,1,1], "exceeds");
      expectReliability([10,1,1,0,1], "completed repair time");
      expectReliability([0,0,0,0,0], "Complete every field");
      expectReliability([10,-1,1,1,0], "Complete every field");
      expectReliability([1000,0.001,1,1,0.001], "> 99.999 %");
      expectReliability([480,12,4,4,8], "97.5 %");
      language("vi");
      check(text("#reliability .results").includes("97,5 %"), "Vietnamese decimal");
      expectReliability([24,1,1,0,0], "Chưa có lần khôi phục", "Còn một sự cố mở");
      expectReliability([24,25,1,1,0], "Giờ dừng vượt");
    }
    if (utilities) {
      const verify = (id, values, ...expected) => {
        fillPanel(id, values);
        for (const value of expected)
          check(text("#" + id + " .results").includes(value), id + " expected " + value);
      };
      language("en");
      verify("cda", [0,0.1,2000,2000], "0 kWh");
      verify("cda", [-1,0.1,2000,2000], "Complete every field");
      verify("cda", [1,0.1,8785,2000], "Complete every field");
      verify("cda", [0.5,0.1,2000,2000], "60,000 m³", "3 kW", "6,000 kWh", "12,000,000 ₫");
      verify("hvac", [36,12,7,50], "colder");
      verify("hvac", [36,7,7,50], "0 kW");
      verify("hvac", [36,7,12,0], "Complete every field");
      verify("hvac", [36,7,12,50], "5 K", "209.3 kW", "4.186");
      verify("solar", [100,1200,0,2000], "0 ₫");
      verify("solar", [100,1200,100,2000], "240,000,000 ₫");
      verify("solar", [100,1200,101,2000], "Complete every field");
      verify("solar", [100,1200,75,2000], "120,000 kWh", "90,000 kWh", "30,000 kWh", "180,000,000 ₫");
      language("vi");
      check(text("#cda .results").includes("12.000.000 ₫"), "Vietnamese air cost");
      check(text("#hvac .results").includes("4,186"), "Vietnamese COP");
      check(text("#solar .results").includes("180.000.000 ₫"), "Vietnamese solar savings");
      verify("hvac", [36,12,7,50], "Nước hồi lạnh hơn");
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
  console.log("Bilingual checks passed for all tools, including five quote ranking cases.");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
