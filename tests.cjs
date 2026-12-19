const assert = require("assert"),
  f = {};
function panel(k, a, b, c, d, fn) {
  f[k] = fn;
}
let s = require("fs").readFileSync("index.html", "utf8");
eval(
  "const money=x=>x.toLocaleString('vi-VN')+' ₫',fmt=x=>x.toLocaleString('vi-VN',{maximumFractionDigits:3}),cash=x=>money(Math.round(x));" +
    s.slice(s.indexOf("const pos ="), s.indexOf("tools.forEach")),
);
let vals = (k, ...a) => Object.values(f[k](...a));
assert.deepEqual(vals("dien", 1, 0, 2, 200, 1, 100, 1, 0), [
  "10 A",
  "2 kW",
  "2 V · 1 %",
]);
assert.equal(vals("dien", 0, 1, 10, 400, 1, 0, 0, 0)[1], "6,928 kW");
assert.equal(vals("nang-luong", 2, 1, 100, 10, 2000)[3], "2 năm");
assert.match(vals("nang-luong", 1, 2, 100, 10, 2000)[3], /Không/);
assert.equal(vals("bcer", 10, 2, 1000, 0.5)[2], "10.000 ₫");
assert.match(
  vals("bao-tri", "A", "2028-01-31", 1, 2)[1],
  /29\/2\/2028 · 31\/3\/2028/,
);
assert.equal(vals("tai-chinh", 100, 80, 20, 2, 0)[3], "20 ₫");
assert.equal(vals("tai-chinh", 100, 80, 20, 2, 10)[3], "4 ₫");
assert.throws(() => vals("lien-ket", "test", "javascript:void(0)"));
assert.equal(vals("lien-ket", "test", "https://example.org")[0], "example.org");
console.log("10 passed");
