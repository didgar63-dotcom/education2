import Head from 'next/head'
export default function Home(){ return (
  <div dir="rtl" style={{fontFamily: 'Vazirmatn, Arial, sans-serif'}}>
    <Head><title>دیدگر — MVP</title></Head>
    <main style={{maxWidth:900, margin:'40px auto', padding:20, background:'#0b1220', color:'#fff', borderRadius:16}}>
      <h1 style={{fontSize:32, marginBottom:8}}>دیدگر — MVP</h1>
      <p style={{color:'#cbd5e1'}}>این یک نسخهٔ ساده و مستحکم برای دیپلوی فوری روی Vercel است.</p>
      <ul style={{marginTop:16}}>
        <li>• صفحهٔ اصلی آماده</li>
        <li>• API سلامت: <code>/api/health</code></li>
        <li>• RTL و فونت وب فارسی از گوگل‌فونت</li>
      </ul>
      <div style={{marginTop:20}}>
        <a href="/api/health" style={{padding:'8px 12px', background:'#7c3aed', color:'white', borderRadius:8, textDecoration:'none'}}>بررسی سلامت API</a>
      </div>
    </main>
  </div>
) }
