// ค่าตั้งต้นของหน้าเว็บ — แก้ไฟล์นี้ไฟล์เดียวเมื่อติดตั้งหรือย้ายระบบไปบัญชีลูกค้า (ห้ามใส่ token หรือ secret ในไฟล์นี้ เพราะทุกคนเปิดดูได้)
const CONFIG = {
  // Web app URL ของ Apps Script (Deploy > Manage deployments) ลงท้ายด้วย /exec
  API_URL: 'https://script.google.com/macros/s/AKfycby4TzcH4FFhjjElMa-PvH27T8q21ZTzNlUzJVEZgDGdGw-9xb3JBTE6HWZc9DIBUtWm/exec',
  // LIFF ID จาก LINE Developers > LINE Login channel > LIFF
  LIFF_ID: '2012161133-LGkPzKg4',
  // Basic ID ของ OA เช่น @244rwmhe (ใช้กับปุ่มเพิ่มเพื่อนและปุ่มกลับไปที่แชท)
  OA_ID: '@244rwmhe',
  // ชื่อหมู่บ้านที่แสดงในหน้าแรก (เว้นว่างได้)
  VILLAGE_NAME: 'บ้านฮ่างต่ำเหนือ',
  // จุดกึ่งกลางของ "แผนที่จริง" ในฟอร์มแจ้งเหตุ [ละติจูด, ลองจิจูด] (ใน Google Maps กดค้างที่กลางหมู่บ้านแล้วคัดลอกตัวเลข)
  MAP_CENTER: [19.289861, 99.498438],
  // สถานที่สำคัญที่แสดงป้ายชื่อบนแผนที่จริง
  MAP_LANDMARKS: [
    { name: 'วัดฮ่างต่ำ', lat: 19.288781, lng: 99.498703 },
    { name: 'โรงเรียนบ้านฮ่างต่ำ', lat: 19.291018897870384, lng: 99.49900837131797 },
  ],
};
