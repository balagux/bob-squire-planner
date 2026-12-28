# BOB Squire Planner — งบ 300 Div

เว็บ planner แบบ interactive สำหรับบิลด์ **Duelist Knight · Summon Squire “BOB”** (สาย Whirling Assault + Tempest Bell แบบ 0-button) ใน **Path of Exile 2 · 1.0 Conquerors of Wraeclast** จัดงบ **300 Divine Orbs**

> **Live site:** https://balagux.github.io/bob-squire-planner/

![Preview](preview.png)

## ฟีเจอร์

- **แผนงบแบบโต้ตอบ** — ติ๊ก/เอาติ๊กไอเทมแต่ละชิ้นได้ ยอดรวม งบที่เหลือ และกราฟอัปเดตทันที
- **Preset 4 แบบ**
  - ขั้นต่ำ (Core + Brutus) ~29 div
  - ประหยัดสุดคุ้ม ~148 div
  - **แนะนำในงบ 300 ~218 div** (เหลือเงินสำรอง ~82 div)
  - MAX ~278 div
- **ราคาทุกชิ้น** — unique ใช้ราคาอ้างอิงจาก poe2mt วันที่ 28 ธ.ค. 2026, ช่อง rare/gem/jewel เป็นงบประมาณที่ตั้งไว้
- **การ์ดไอเทมผู้เล่น + Bob (Squire)** อธิบายว่าทำไมต้องใช้และทางเลือกประหยัด
- **ชุดสกิล / กลไกบิลด์ / stat เป้าหมาย / ลำดับการซื้อ 6 เฟส** พร้อมเช็กลิสต์
- **สแนปช็อตราคา + ของที่ไม่ควรซื้อ** (Mageblood, Aldur's Legacy, Headhunter ฯลฯ)
- ปุ่ม **คัดลอกลิสต์** และ **พิมพ์ / บันทึก PDF**
- Responsive รองรับมือถือ · ไฟล์เดียวจบ ไม่มี dependency ภายนอก (ยกเว้น Google Fonts)

## สรุปตัวเลขในแผนแนะนำ

| กลุ่ม | รวม |
|---|---:|
| Core unique (Fallen Formation, Hallowed Monarch, Aegis Aurora, Crown of Eyes, Irongrasp, Heroic Tragedy) | 28.5 div |
| อัปเกรดหลัก (Master's Reach, Duality, Astramentis, anoint, corrupt หมวก) | 69.3 div |
| Rare / Gem / Jewel (งบประมาณ) | 45.1 div |
| ออปชัน (Against the Darkness, Megalomaniac, อัปเกรดกระบอง/rare/corrupt) | 74.7 div |
| **รวมใช้จ่าย** | **217.6 div** |
| **เงินสำรอง** | **82.4 div** |

## หมายเหตุ

- ราคาเป็น snap shot วันที่ **28 ธ.ค. 2026** (SC Conquerors of Wraeclast, 1 div ≈ 22.8 chaos ≈ 380 ex) — ตลาดผันผวนเร็วมาก ควรเช็ค trade / poe.ninja ก่อนซื้อทุกครั้ง
- แหล่งอ้างอิง: [poe2mt.com](https://poe2mt.com) · [poe.ninja](https://poe.ninja/poe2/builds/conquerorsofwraeclast) · Mobalytics (BigWingz — The Immortal Squire Knight; Ruetoo — Whirling Assault Squire) · Reddit r/pathofexile2builds
- โปรเจกต์แฟนเมด ไม่ได้ affiliated กับ Grinding Gear Games

## รันในเครื่อง

เปิด `index.html` ตรง ๆ หรือ

```bash
python -m http.server 8765
# http://127.0.0.1:8765/
```

## Deploy

โฮสต์บน GitHub Pages จาก branch `main` (root) อัตโนมัติเมื่อ push
