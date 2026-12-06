# เว็บสถิติหวย 5 ประเภท

หน้าเว็บหน้าเดียว มีแท็บหวยไทย หวยลาว หวยฮานอย สลากออมสิน และสลาก ธ.ก.ส.
แต่ละแท็บมีผลงวดล่าสุด ตัวสุ่มเลขพร้อม % และเลขกลับ แล้วตามด้วยสถิติย้อนหลัง

## ไฟล์ที่ต้องอัปโหลดขึ้นเว็บ

อัปโหลด 4 ไฟล์นี้ไว้ในโฟลเดอร์เดียวกันบนโฮสต์ใดก็ได้ (เว็บโฮสติ้งทั่วไป, GitHub Pages, Netlify ฯลฯ)
ไม่ต้องใช้ฐานข้อมูลหรือโปรแกรมฝั่งเซิร์ฟเวอร์

- `index.html`: ตัวหน้าเว็บ
- `lotto.css`: หน้าตา
- `lotto.js`: ตัวคำนวณสถิติและตัวสุ่ม
- `data.js`: ข้อมูลผลรางวัล

เปิดแท็บไหนก็ได้โดยตรงด้วยลิงก์ `#thai` `#lao` `#hanoi` `#gsb` `#baac` เช่น `https://เว็บของคุณ/#lao`

โฟลเดอร์ `tools` และ `data-src` ใช้อัปเดตข้อมูล ถ้าใช้ GitHub Pages ตามหัวข้อถัดไปต้องอัปโหลดด้วย
ระบบอัปเดตอัตโนมัติจะใช้สองโฟลเดอร์นี้ ส่วนโฮสต์อื่นไม่ต้องอัปโหลด

## นำขึ้นเว็บฟรีด้วย GitHub Pages (อัปเดตผลอัตโนมัติ)

1. สมัคร GitHub ที่ github.com/signup โดยตั้งชื่อผู้ใช้เป็นชื่อเว็บที่ต้องการ เช่น `lottth`
   (ถ้ามีบัญชีอยู่แล้ว สร้าง Organization ฟรีชื่อนั้นแทนได้ ที่ github.com/organizations/plan)
2. สร้าง repository ใหม่ชื่อ `lottth.github.io` (ชื่อผู้ใช้ตามด้วย .github.io) เลือก Public
3. ในหน้า repository กด Add file > Upload files แล้วลากทุกอย่างในโฟลเดอร์นี้ลงไป
   (รวมโฟลเดอร์ `.github`, `tools`, `data-src`) แล้วกด Commit changes
   ถ้าโฟลเดอร์ `.github` ไม่ขึ้น ให้กด Add file > Create new file พิมพ์ชื่อ
   `.github/workflows/update.yml` แล้ววางเนื้อหาไฟล์นั้นลงไป
4. ไปที่ Settings > Pages ตรง Source เลือก GitHub Actions
5. ไปที่แท็บ Actions เลือก update-lotto แล้วกด Run workflow

ราว 1–2 นาที เว็บจะขึ้นที่ `https://lottth.github.io` หลังจากนั้นระบบจะเช็กงวดใหม่เองวันละ 3 รอบ
(08:00, 17:00, 21:30 น.) เจองวดใหม่ก็อัปเดตเว็บให้ทันที ดูผลแต่ละรอบได้ในแท็บ Actions

## อัปเดตข้อมูลเองบนเครื่อง

รันใน PowerShell จากโฟลเดอร์นี้ แล้วอัปโหลด `data.js` ใหม่ขึ้นเว็บ

```powershell
powershell -ExecutionPolicy Bypass -File tools\update_thai.ps1  -OutFile data-src\thai.json
powershell -ExecutionPolicy Bypass -File tools\update_lao.ps1   -OutFile data-src\lao.json
powershell -ExecutionPolicy Bypass -File tools\update_hanoi.ps1 -OutFile data-src\hanoi.json
powershell -ExecutionPolicy Bypass -File tools\update_gsb.ps1   -OutFile data-src\gsb.json
powershell -ExecutionPolicy Bypass -File tools\update_baac.ps1  -OutFile data-src\baac.json
python tools\build_data.py data-src data.js
```

แต่ละสคริปต์จะดึงผล 100 งวดล่าสุด แล้วพิมพ์ `UPDATED ...` เมื่อมีงวดใหม่ หรือ `NO_UPDATE ...` เมื่อยังไม่มี

| หวย | ออกผล | แหล่งข้อมูล |
|---|---|---|
| หวยไทย | วันที่ 1 และ 16 | glo.or.th |
| หวยลาว | จันทร์ถึงศุกร์ | lotto.teenee.com |
| หวยฮานอย (XSMB) | ทุกวัน | github.com/khiemdoan/vietnam-lottery-xsmb-analysis |
| สลากออมสิน | วันที่ 16 | psc.gsb.or.th |
| สลาก ธ.ก.ส. | วันที่ 16 | baac.or.th |

สลากออมสินมีข้อมูล 90 งวด เพราะเว็บธนาคารแสดงย้อนหลังได้เท่านั้น

## ข้อควรรู้

- สถิติใช้ดูย้อนหลังเท่านั้น ทุกเลขมีโอกาสออกเท่ากันในทุกงวด % ในตัวสุ่มเป็นน้ำหนักที่ใช้สุ่ม ไม่ใช่โอกาสถูกรางวัล
- หวยลาวและหวยฮานอยไม่มีช่องทางซื้อถูกกฎหมายในประเทศไทย การแทงผ่านเจ้ามือในไทยผิดกฎหมาย
- ฟอนต์ Kanit และ Sarabun โหลดจาก Google Fonts ถ้าโหลดไม่ได้จะใช้ฟอนต์ของเครื่องแทน
