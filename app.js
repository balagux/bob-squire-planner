(function () {
  "use strict";
  var D = window.BUILD_DATA;
  if (!D) return;

  var CAT_LABEL = { core: "แกนหลัก", upgrade: "อัปเกรดหลัก", rare: "Rare / Gem / Jewel", option: "ออปชัน / หรู" };
  var CAT_ORDER = ["core", "upgrade", "rare", "option"];
  var COLORS = { core: "#e0b45c", upgrade: "#dd8543", rare: "#4fb3a5", option: "#9c80d8", reserve: "#3a3328" };
  var ITEMS = D.items || [];
  var byId = {};
  ITEMS.forEach(function (it) { byId[it.id] = it; });

  function fmt(n) {
    if (!isFinite(n)) n = 0;
    var r = Math.round(n * 10) / 10;
    return r.toLocaleString("en-US", { maximumFractionDigits: 1 });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var tbody = document.getElementById("itemBody");
  if (!tbody) return;
  var html = "";
  ITEMS.forEach(function (it) {
    var links = "";
    if (it.links && it.links.length) {
      links = '<div class="trade-links">' + it.links.map(function (l, i) {
        return '<a class="trade-link' + (i > 0 || l.alt ? " alt" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener" title="เปิด poe2 trade (Instant Buyout)">' + esc(l.label || "Trade") + " ↗</a>";
      }).join("") + "</div>";
    } else {
      links = '<span class="muted small">—</span>';
    }
    var ico = it.icon
      ? '<span class="item-ico"><img src="' + esc(it.icon) + '" alt="" loading="lazy"></span>'
      : '<span class="item-ico ph">✦</span>';
    html += '<tr data-id="' + it.id + '" data-cat="' + it.cat + '" class="off">' +
      '<td class="chk"><input class="pick" type="checkbox" id="chk-' + it.id + '" data-id="' + it.id + '"></td>' +
      '<td class="item-cell"><label for="chk-' + it.id + '"><span class="irow">' + ico + '<span class="itxt"><span class="iname">' + esc(it.name) + '</span><span class="inote">' + esc(it.note || "") + '</span></span></span></label></td>' +
      '<td class="slot-cell">' + esc(it.slot || "") + '</td>' +
      '<td class="num">' + fmt(it.price) + ' <small>div</small></td>' +
      '<td class="links-cell">' + links + '</td>' +
      '<td><span class="badge ' + it.cat + '">' + CAT_LABEL[it.cat] + '</span></td>' +
      '</tr>';
  });
  tbody.innerHTML = html;

  var budgetInput = document.getElementById("budget");
  var allChecks = function () { return Array.prototype.slice.call(tbody.querySelectorAll("input.pick")); };

  function applyPreset(key) {
    var set = {};
    (D.presets[key] || []).forEach(function (id) { set[id] = true; });
    allChecks().forEach(function (cb) { cb.checked = !!set[cb.dataset.id]; });
    document.querySelectorAll(".preset").forEach(function (b) {
      b.classList.toggle("active", b.dataset.preset === key);
    });
    update();
  }

  function update() {
    var budget = parseFloat(budgetInput.value);
    if (!isFinite(budget) || budget < 0) budget = 0;
    var total = 0, selected = 0;
    var byCat = { core: 0, upgrade: 0, rare: 0, option: 0 };
    allChecks().forEach(function (cb) {
      var it = byId[cb.dataset.id];
      var row = cb.closest("tr");
      row.classList.toggle("on", cb.checked);
      row.classList.toggle("off", !cb.checked);
      if (cb.checked) { total += it.price; byCat[it.cat] += it.price; selected++; }
    });
    var remaining = budget - total;
    var denom = Math.max(budget, total, 0.0001);

    var sb = document.getElementById("statBudget");
    if (sb) sb.innerHTML = fmt(budget) + " <small>div</small>";
    var st = document.getElementById("statTotal");
    if (st) st.innerHTML = fmt(total) + " <small>div</small>";
    var sr = document.getElementById("statRemain");
    if (sr) sr.innerHTML = fmt(remaining) + " <small>div</small>";
    var rb = document.getElementById("statRemainBox");
    if (rb) { rb.classList.remove("good", "warn"); rb.classList.add(remaining < 0 ? "warn" : "good"); }

    document.getElementById("segCore").style.width = (byCat.core / denom * 100) + "%";
    document.getElementById("segUpgrade").style.width = (byCat.upgrade / denom * 100) + "%";
    document.getElementById("segRare").style.width = (byCat.rare / denom * 100) + "%";
    document.getElementById("segOption").style.width = (byCat.option / denom * 100) + "%";
    document.getElementById("segReserve").style.width = (remaining > 0 ? remaining / denom * 100 : 0) + "%";

    document.getElementById("legCore").textContent = fmt(byCat.core);
    document.getElementById("legUpgrade").textContent = fmt(byCat.upgrade);
    document.getElementById("legRare").textContent = fmt(byCat.rare);
    document.getElementById("legOption").textContent = fmt(byCat.option);
    document.getElementById("legReserve").textContent = fmt(remaining > 0 ? remaining : 0);

    var status = document.getElementById("statusBox");
    status.classList.remove("ok", "over", "warn");
    var msg;
    if (remaining < 0) {
      status.classList.add("over");
      msg = "⚠ เกินงบ " + fmt(-remaining) + " div — ปิดรายการออปชัน/ลดงบ rare หรือเพิ่มงบ";
    } else if (budget > 0 && remaining / budget < 0.08) {
      status.classList.add("warn");
      msg = "งบแน่นมาก — เหลือ buffer แค่ " + fmt(remaining) + " div (" + Math.round(remaining / budget * 100) + "%)";
    } else if (budget > 0 && remaining / budget > 0.35) {
      status.classList.add("ok");
      msg = "✓ เหลือเยอะ (" + fmt(remaining) + " div) — เก็บเป็นเงินสำรอง หรืออัปเกรดเพิ่มได้";
    } else {
      status.classList.add("ok");
      msg = "✓ เหมาะสม — เหลือ buffer " + fmt(remaining) + " div (" + Math.round(remaining / budget * 100) + "%) สำหรับราคาที่ผันผวน";
    }
    status.textContent = msg;

    var shares = [];
    CAT_ORDER.forEach(function (c) { if (byCat[c] > 0) shares.push({ label: CAT_LABEL[c], val: byCat[c], color: COLORS[c] }); });
    if (remaining > 0) shares.push({ label: "สำรอง", val: remaining, color: COLORS.reserve });
    var sum = shares.reduce(function (a, b) { return a + b.val; }, 0) || 1;
    var acc = 0, stops = [];
    shares.forEach(function (s) {
      var start = acc / sum * 100; acc += s.val; var end = acc / sum * 100;
      stops.push(s.color + " " + start.toFixed(2) + "% " + end.toFixed(2) + "%");
    });
    document.getElementById("donut").style.background = "conic-gradient(" + stops.join(",") + ")";
    var pctUsed = budget > 0 ? Math.min(100, total / budget * 100) : 100;
    document.getElementById("donutPct").textContent = Math.round(pctUsed) + "%";
    var dl = "";
    shares.forEach(function (s) {
      dl += '<div><span><i class="dot" style="background:' + s.color + '"></i>' + s.label + "</span><b>" + fmt(s.val) + "</b></div>";
    });
    document.getElementById("dlist").innerHTML = dl;

    document.getElementById("grandTotal").innerHTML = fmt(total) + " <small>div</small>";
    document.getElementById("selCount").textContent = "(" + selected + " รายการ)";
  }

  tbody.addEventListener("change", function (e) {
    if (e.target && e.target.matches && e.target.matches("input.pick")) {
      document.querySelectorAll(".preset").forEach(function (b) { b.classList.remove("active"); });
      update();
    }
  });
  budgetInput.addEventListener("input", update);
  document.querySelectorAll(".preset").forEach(function (btn) {
    btn.addEventListener("click", function () { applyPreset(btn.dataset.preset); });
  });

  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.dataset.filter;
      allChecks().forEach(function (cb) {
        var row = cb.closest("tr");
        row.classList.toggle("hide", !(f === "all" || row.dataset.cat === f));
      });
    });
  });

  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 1800);
  }
  function copyText(text, okMsg) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(okMsg || "คัดลอกแล้ว ✓"); }
      catch (err) { toast("คัดลอกไม่สำเร็จ — ลากเลือกเองได้"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg || "คัดลอกแล้ว ✓"); }, fallback);
    } else { fallback(); }
  }

  var copyBtn = document.getElementById("copyBtn");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var lines = [(D.copyTitle || "BOB Planner") + " — งบ " + fmt(parseFloat(budgetInput.value) || 0) + " div"];
    var total = 0;
    allChecks().forEach(function (cb) {
      if (!cb.checked) return;
      var it = byId[cb.dataset.id];
      total += it.price;
      var lk = (it.links && it.links[0]) ? " — " + it.links[0].url : "";
      lines.push("• " + it.name + " [" + it.slot + "] — " + fmt(it.price) + " div" + lk);
    });
    lines.push("รวม: " + fmt(total) + " div");
    copyText(lines.join("\n"), "คัดลอกลิสต์แล้ว ✓");
  });

  var pobBtn = document.getElementById("copyPobBtn");
  var pobArea = document.getElementById("pobCode");
  if (pobBtn && pobArea) pobBtn.addEventListener("click", function () {
    pobArea.focus(); pobArea.select();
    copyText(pobArea.value, "คัดลอกโค้ด PoB แล้ว ✓");
  });

  document.querySelectorAll(".checklist input[type=checkbox].pick").forEach(function (cb) {
    cb.addEventListener("change", function () {
      var li = cb.closest("li");
      if (li) li.classList.toggle("done", cb.checked);
    });
  });

  var presetFromHash = (D.presets[location.hash.replace("#preset=", "")]) ? location.hash.replace("#preset=", "") : null;
  applyPreset(presetFromHash || D.defaultPreset || "recommended");
})();
