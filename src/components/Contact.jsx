
import React from 'react';

function Contact() {
  return (
    <div style={{ height: '100vh' }}>
      {}
      <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(90deg, #FDBE34 0%, #FFC107 100%)', padding: '60px 100px', borderRadius: '16px', margin: '80px auto', maxWidth: '1100px' }}>
        <div style={{ color: '#fff', maxWidth: '45%' }}>
          <h2 style={{ fontSize: '34px', fontWeight: '700', lineHeight: '1.3', marginBottom: '10px' }}>Contact us through your preferred channel below</h2>
          <p style={{ color: '#000', fontSize: '18px', marginTop: '15px', lineHeight: '1.4' }}>Reach real buyers & sell your car securely with Sanluis Autoshop.</p>
        </div>
        <div style={{ position: 'relative', width: '280px', height: '200px' }}>
          <div style={{ position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '85%', height: '100px', background: 'linear-gradient(180deg, #FFB300, #FFA000)', borderRadius: '6px 6px 0 0', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}></div>
          <div style={{ position: 'absolute', bottom: '0', width: '100%', height: '140px', background: '#fff', borderRadius: '8px', clipPath: 'polygon(0 0, 100% 0, 50% 60%, 0 0)', boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)' }}></div>
          <div style={{ position: 'absolute', top: '-40px', right: '-30px', width: '70px', height: '70px', background: '#FFD600', borderRadius: '50% 50% 40% 40%', boxShadow: 'inset 0 -4px 0 rgba(0, 0, 0, 0.1)', transform: 'rotate(-10deg)' }}>
            <div style={{ position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)', width: '16px', height: '16px', background: '#FFD600', borderRadius: '50%', boxShadow: '0 2px 0 rgba(0, 0, 0, 0.1)' }}></div>
            <div style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#E53935', color: '#fff', fontSize: '14px', fontWeight: '700', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)' }}>1</div>
          </div>
        </div>
      </section>

      {}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '30px 100px 80px' }}>
        <div style={{ backgroundColor: '#FDBE34', color: '#fff', borderRadius: '6px', width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>✉</div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <strong style={{ color: '#000', fontWeight: '600', fontSize: '16px' }}>hello@sanluisautos.com</strong>
          <span style={{ color: '#555', fontSize: '14px' }}>Available 24 hrs a day</span>
        </div>
      </div>
    </div>
  );
}

export default Contact;