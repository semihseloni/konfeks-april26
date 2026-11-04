import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Semih Seloni | Konfeks Tekstil',
  description: 'Digital business card for Semih Seloni at Konfeks Tekstil.',
  robots: { index: false, follow: false },
};

const links = [
  { label: 'WhatsApp', href: 'https://wa.me/905324681697', icon: '↗' },
  { label: 'Call', href: 'tel:+905324681697', icon: '↗' },
  { label: 'Email', href: 'mailto:semih@konfeks.net', icon: '↗' },
  { label: 'Website', href: 'https://www.konfeks.net', icon: '↗' },
];

export default function ContactPage() {
  return (
    <main style={{minHeight:'100vh',background:'#f5f5f3',padding:'48px 16px',fontFamily:'Arial,Helvetica,sans-serif',color:'#181818'}}>
      <section style={{maxWidth:440,margin:'0 auto',background:'#fff',border:'1px solid #e8e8e5',borderRadius:24,padding:'32px 26px',boxShadow:'0 12px 40px #0000000a'}}>
        <div style={{fontSize:14,fontWeight:800,letterSpacing:3,marginBottom:36}}>KONFEKS<span style={{color:'#aaa'}}>.</span></div>
        <img src="/contact/semih.jpg" alt="Semih Seloni" width={88} height={88} style={{objectFit:'cover',borderRadius:18,marginBottom:16}} />
        <h1 style={{fontSize:32,letterSpacing:-1.2,margin:'0 0 5px'}}>Semih Seloni</h1>
        <p style={{color:'#777',margin:'0 0 6px'}}>Konfeks Tekstil</p>
        <p style={{color:'#999',fontSize:14,margin:'0 0 30px'}}>Istanbul, Türkiye</p>
        <a href="/contact/semih-seloni.vcf" download="Semih_Seloni.vcf" style={{display:'block',textAlign:'center',background:'#181818',color:'#fff',textDecoration:'none',padding:16,borderRadius:12,fontWeight:700,marginBottom:22}}>Save Contact ↓</a>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {links.map(link => <a key={link.label} href={link.href} target={link.label==='WhatsApp'||link.label==='Website'?'_blank':undefined} rel="noopener noreferrer" style={{border:'1px solid #e6e6e6',padding:'17px 14px',borderRadius:12,textDecoration:'none',color:'#222',fontWeight:600,display:'flex',justifyContent:'space-between'}}>{link.label}<span>{link.icon}</span></a>)}
        </div>
        <div style={{marginTop:30,borderTop:'1px solid #eee',paddingTop:25,textAlign:'center'}}>
          <h2 style={{fontSize:17,margin:'0 0 6px'}}>Connect on WeChat</h2>
          <p style={{color:'#777',fontSize:13,margin:'0 0 15px'}}>Scan this code with WeChat to add me.</p>
          <img src="/contact/wechat-qr.png" alt="Semih Seloni WeChat friend QR code" width={240} height={242} style={{objectFit:'contain',maxWidth:'100%',display:'block',margin:'0 auto'}} />
          <p style={{fontSize:12,color:'#777',overflowWrap:'anywhere',marginTop:15}}>WeChat ID: wxid_ql75rd5f70ou12</p>
        </div>
      </section>
    </main>
  );
}
