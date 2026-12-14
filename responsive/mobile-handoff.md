# เอกสารส่งต่อ: เวอร์ชันมือถือและ iPad — ALT Design Office

วันที่: 2026-12-14
Repo: https://github.com/Kimmypim/alt-redesign/tree/kapaokai/responsive

## 1. ภาพรวม

- เว็บ static (HTML / CSS / JS) รองรับคอม มือถือ และ iPad **ในไฟล์ชุดเดียว** ไม่มีเวอร์ชันมือถือแยก
- โฟลเดอร์ `responsive/` เป็นสำเนาของเว็บชุดหลัก ถ้าแก้ชุดใดชุดหนึ่ง ต้องแก้อีกชุดให้ตรงกันเอง
- ภาษา: JP / TH / EN

## 2. วิธีเปิดดู

ต้องมี Node.js แล้วรันในโฟลเดอร์นี้:

```bash
node server.js
```

เปิด http://localhost:3000 ถ้าดูจากมือถือที่ใช้ Wi-Fi เดียวกัน ให้ใช้ `http://<IP ของคอม>:3000`

## 3. หน้าและไฟล์ที่เกี่ยวข้อง

หน้าย่อยทุกหน้าใช้ `nav-dropdown.css`, `hv2-navbar.css`, `contact-footer.css`, `nav-dropdown.js` และ `cat-i18n.js` ร่วมกัน

| หน้า | CSS เฉพาะหน้า | JS เฉพาะหน้า |
|---|---|---|
| `index.html` | `home-v2.css` | `home-v2.js` |
| `pages/about.html` | `about.css` | `about.js` |
| `pages/blog.html` | `blog.css` | `blog.js` |
| `pages/contact.html` | `contact.css` | `contact.js` |
| `pages/members.html` | `members.css` | `members.js` |
| `pages/message.html` | `message.css` | `message.js` |
| `pages/news.html` | `news.css` | `news.js` |
| `pages/news-detail.html` | `blog.css` | `news-detail.js` |
| `pages/policy.html` | `about.css`, `policy.css` | `policy.js` |
| `pages/process.html` | `process.css` | `process.js` |
| `pages/service.html` | `about.css`, `service.css` | `service.js` |
| `pages/service-detail.html` | `service-detail.css` | `service-detail.js` |
| `pages/voice.html` | `voice.css` | `voice-data.js`, `voice.js` |
| `pages/voice-detail.html` | `blog.css` | `voice-data.js`, `voice-detail.js` |
| `pages/work-detail.html` | `work-detail.css` | `work-detail.js` |
| `pages/works.html` | `works.css` | `works.js` |

## 4. Breakpoint (max-width, px)

| ไฟล์ | ค่าที่ใช้ |
|---|---|
| `home-v2.css` | 480, 640, 720, 768, 860, 900, 960, 1024, 1240 (และ min-width 641) |
| `hv2-navbar.css` | 420, 480, 640, 768, 960, 1120 |
| `contact-footer.css` | 720, 768, 1024 |
| `about.css` | 600, 640, 768, 900, 1024 |
| `blog.css` | 640, 900, 960, 1024 |
| `contact.css` | 600, 640, 900, 960, 1024 |
| `members.css` | 440, 560, 720, 900, 960, 1024 |
| `message.css` | 640, 900, 960, 1024 |
| `news.css` | 480, 560, 640, 820, 860, 900, 960, 1024 |
| `policy.css` | 640, 960 |
| `process.css` | 640, 760, 768, 900, 1024 |
| `service-detail.css` | 640, 900, 960, 1024 |
| `service.css` | 640, 1024 |
| `voice.css` | 640, 900, 1024, 1120 |
| `work-detail.css` | 640, 900, 960, 1024 |
| `works.css` | 640, 900, 1120 |

## 5. การแสดงผลที่ตรวจแล้ว

- วัดทั้ง 16 หน้าที่ความกว้าง 375, 768, 820 และ 1024 px ไม่พบเนื้อหาล้นจอ
- เมนูบนมือถือและ iPad แนวตั้งเป็นปุ่ม ☰ (สุ่มเปิดดูหน้า About)
- บนมือถือ การ์ด VOICE และการ์ด 3 ใบด้านล่างเรียงเป็นคอลัมน์เดียว
- บน iPad (768) การ์ด Service และ Members เป็น 2 คอลัมน์

## 6. สิ่งที่แก้สำหรับ iPad

หน้าแรก ส่วน VOICE และ Blog: การ์ดใบที่ 3 ที่เหลือเดี่ยวจัดให้อยู่กลาง (กฎอยู่ท้าย `css/home-v2.css` ช่วง 641–1024 px)

การ์ดในหน้าแรกปิดการเคลื่อนไหวทั้งหมด (เลื่อนเข้า, hover, ซูมรูป)

## 7. ข้อจำกัดและสิ่งที่ควรตรวจต่อ

- ทดสอบด้วยการจำลองขนาดจอเท่านั้น ยังไม่ได้ทดสอบบน iPhone, Android หรือ iPad เครื่องจริง
- ดูภาพเพียงบางหน้า ไม่ได้ดูครบทุกหน้า
- ปุ่มกรองในหน้า News เปลี่ยนข้อความหลังการวัด (คำภาษาไทยยาวขึ้น) ควรตรวจบนจอแคบอีกครั้ง
- ยังไม่ได้ตรวจที่ความกว้างต่ำกว่า 375 px และมือถือแนวนอน
- ฟอนต์โหลดจาก Google Fonts ต้องต่ออินเทอร์เน็ตจึงแสดงตรงตามแบบ
- เครื่องมือตรวจดีไซน์เตือนเรื่อง contrast ต่ำและตัวอักษรเล็กกว่า 11–12 px ซึ่งเป็นดีไซน์เดิมและยังไม่ได้แก้
