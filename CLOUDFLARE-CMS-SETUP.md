# ALT Design Office — Cloudflare Pages + CMS Setup Guide (No Credit Card Required)

ระบบ CMS (`/admin`) นี้ทำงานบน **Cloudflare Pages + Cloudflare D1** ฟรี 100% โดย **ไม่ต้องผูกบัตรเครดิต**

## ขั้นตอนตั้งค่าบน Cloudflare Dashboard (~3 นาที)

### 1. Deploy เว็บขึ้น Cloudflare Pages
1. เข้า https://dash.cloudflare.com/ → **Workers & Pages** → **Create** → แท็บ **Pages** → **Connect to Git**
2. เลือก Repository: `Kimmypim/alt-redesign` (Branch: `main`)
3. ตั้งค่า Build:
   - **Build command**: *(เว้นว่างไว้)*
   - **Build output directory**: `/`
4. กด **Save and Deploy**

### 2. สร้างฐานข้อมูล Cloudflare D1 (ฟรี ไม่ต้องผูกบัตร)
1. ใน Cloudflare Dashboard → **Storage & Databases** → **D1 SQL Database** → **Create**
2. ตั้งชื่อ: `alt-cms-db` → กด **Create**
3. ไปที่แท็บ **Console** ของฐานข้อมูล `alt-cms-db` แล้วคัดลอกคำสั่ง SQL จากไฟล์ `db/schema.sql` ไปวางแล้วกด **Execute**
4. *(นำเข้าโพสต์เดิมทั้งหมดในเว็บเพื่อให้แอดมินแก้ไขได้)* คัดลอกคำสั่ง SQL จากไฟล์ `db/seed.sql` (125 รายการ: News, Blog, Works, Members) ไปวางใน **Console** แล้วกด **Execute**

### 3. เชื่อมฐานข้อมูล + ตั้งรหัสผ่านแอดมิน (Encrypted Secret)
ไปที่โปรเจกต์ Pages (`alt-redesign`) → **Settings**:
1. **Bindings** → **Add** → **D1 database**:
   - Variable name: `DB`
   - D1 database: `alt-cms-db`
   - กด **Save**
2. **Variables and Secrets** → **Add** (เลือกประเภท **Secret**):
   - `ADMIN_PASSWORD` = รหัสผ่านสำหรับเข้าหน้า `/admin` (ตั้งเองตามต้องการ)
   - `SESSION_SECRET` = ข้อความสุ่มยาวๆ 32 ตัวอักษรขึ้นไป (สำหรับเซ็น Cookie)
   - กด **Save**
3. ไปที่แท็บ **Deployments** → กด **Retry deployment** 1 ครั้งเพื่อให้การตั้งค่ามีผล

### 4. เข้าใช้งานหลังบ้าน CMS
เปิด `https://<ชื่อเว็บ>.pages.dev/admin` แล้วล็อกอินด้วยรหัสผ่านที่ตั้งไว้ใน `ADMIN_PASSWORD` ได้เลย!
- กรอกข้อความ **ภาษาญี่ปุ่น** + อัปโหลดรูป → กด **保存・公開する**
- หน้าเว็บจะแสดงข้อมูลใหม่ทันที และแปลเป็น **อังกฤษ / ไทย** อัตโนมัติเมื่อผู้ใช้สลับภาษา
