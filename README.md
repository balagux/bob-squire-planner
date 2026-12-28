# BOB Squire Planner — Duelist Knight (PoE2 1.0)

เว็บ planner สำหรับบิลด์ **Duelist Knight · Summon Squire “BOB”** ใน **Path of Exile 2 · 1.0 Conquerors of Wraeclast** — มี **2 ชุด** ให้เลือก:

- **WA 300 div (กระบอง):** https://balagux.github.io/bob-squire-planner/ — Whirling Assault + Tempest Bell · Immortal ES/Armour/CI · งบ 300 div
- **Dagger 500 div (มีดคู่):** https://balagux.github.io/bob-squire-planner/dagger.html — Shroud + Blade of Night + Viper · life/armour/block · งบ 500 div

![Preview](preview.png)

## ฟีเจอร์

- **แผนงบโต้ตอบได้ทั้ง 2 สาย** — ติ๊ก/เอาติ๊กไอเทม, ปรับงบ, preset 4 แบบ, กราฟแท่ง/โดนัท, คัดลอกลิสต์, พิมพ์/PDF
  - WA: Core ~29 / ประหยัดสุดคุ้ม ~148 / **แนะนำในงบ 300 ~218** / MAX ~278 div
  - Dagger: Core 28.5 / คุ้มสุด ~300 / **แนะนำในงบ 500 ~425** / MAX ~475 div
- **ลิงก์ poe2 trade ทุกชิ้นแบบ Instant Buyout** (`status.option = "securable"`) พร้อมกรองราคา/สเตตัสสูงสุดให้แล้ว (unique / rare / gem / rune / charm)
- **รูปไอเทม/เจมจริงจาก CDN ของ GGG** (`web.poecdn.com`) — แสดงในตารางแผนงบ, การ์ด gear และชิปสกิล/ซัพพอร์ต
- **PoB Code + ไฟล์ดาวน์โหลด** จากตัวท็อป ladder (`pob/wa-bigwingz.txt`, `pob/dagger-walrus.txt`)
- **Passive Tree** — keystones / ascendancy / anoints / notables ครบ พร้อมลิงก์ผังทางการ `pathofexile.com/passive-skill-tree/...`
- **ชุดสกิล & ซัพพอร์ตแบบละเอียด** ของทั้งผู้เล่นและ Bob (ตรงจาก PoB XML)
- **Leveling Roadmap ตัวใหม่** — จุดเข้า BOB: Act 2 (Esteemed Mentor → Summon Squire), Lv45–46 (Irongrasp + Crown of Eyes + Brutus), Lv54 (Hallowed Monarch), Lv56 (swap to Squire), Lv65 (Duality / Master’s Reach), CI ตอน ES ≥ 4k
- **ลำดับการซื้อ + เช็กลิสต์**, สแนปช็อตราคา, ของที่ไม่ควรซื้อ, ข้อควรระวัง

## ราคา / แหล่งข้อมูล

- ราคา unique: [poe2mt.com](https://poe2mt.com) snapshot **28 ธ.ค. 2026** (SC Conquerors, 1 div ≈ 22.8 chaos ≈ 380 ex)
- แหล่งอ้างอิง: [poe.ninja](https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Knight) · Mobalytics (BigWingz — The Immortal Squire Knight; Ruetoo — Whirling Assault Squire; Jorgen — Strength Stacking Squire; Big Tomato — BOB Dual Dagger) · Reddit r/pathofexile2builds
- ราคา rare/jewel/gem เป็น allowance ไม่ใช่ราคาตายตัว — ปุ่ม Trade กรองเงื่อนไขที่แนะนำไว้ให้แล้ว (Spirit ≥130, Dagger edps ≥300 / aps ≥1.6 ฯลฯ) และตั้ง Instant Buyout ไว้ให้
- โปรเจกต์แฟนเมด ไม่ได้ affiliated กับ Grinding Gear Games

## โครงสร้างไฟล์

```
index.html          # WA 300 div
dagger.html         # Dagger 500 div
style.css           # shared styles
app.js              # interactive planner (reads window.BUILD_DATA)
pob/wa-bigwingz.txt # PoB code (BigWingz_Squire Lv97)
pob/dagger-walrus.txt # PoB code (ConquerorsWalrusTwo Lv98)
preview.png         # OG / README preview
```

## รันในเครื่อง

```bash
python -m http.server 8765
# http://127.0.0.1:8765/index.html
# http://127.0.0.1:8765/dagger.html
```

Deploy: GitHub Pages จาก branch `main` (root) อัตโนมัติเมื่อ push
