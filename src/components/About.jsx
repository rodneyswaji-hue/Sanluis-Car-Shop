
import React from 'react';

function About() {
  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", margin: 0, padding: 0, backgroundColor: '#708090', color: '#333', height: '100vh' }}>
      <header style={{ backgroundColor: '#f7b500', height: '8px', width: '100%' }}></header>

      <section style={{ position: 'relative', width: '100%', height: '40px', background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://cdn.pixabay.com/photo/2016/11/29/12/54/car-key-1865856_1280.jpg") center/cover no-repeat', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', fontWeight: '700', letterSpacing: '1px' }}>About Us</h1>
      </section>

      <div style={{ maxWidth: '1000px', margin: '50px auto', backgroundColor: '#fff', borderRadius: '10px', padding: '40px 60px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)' }}>
        <h2 style={{ fontSize: '2em', fontWeight: '700', color: '#111', marginTop: 0 }}>Our Heritage</h2>
        <p style={{ fontSize: '1.05em', lineHeight: '1.7em', marginBottom: '18px', color: '#444' }}>
          Sanluis is a well-established and trusted automotive brand, underpinned by a successful history and heritage spanning over 66 years. We are importers, distributors, and retailers of vehicles, auto parts, and accessories across the East & Southern African market.
        </p>
        <p style={{ fontSize: '1.05em', lineHeight: '1.7em', marginBottom: '18px', color: '#444' }}>
          We offer an extensive range of automotive products and services through our network of over 80 branches in Kenya, Tanzania, Rwanda, Uganda, and Zambia. Our commitment to reliability, innovation, and customer satisfaction continues to make Sanluis one of the most recognized automotive names in the region.
        </p>

        <div style={{ marginTop: '40px', backgroundColor: '#f8f9fa', padding: '25px 30px', borderLeft: '6px solid #f7b500', borderRadius: '6px' }}>
          <h3 style={{ fontSize: '1.5em', color: '#111', marginBottom: '12px' }}>Driving the Future of Automotive Innovation</h3>
          <p style={{ color: '#333', lineHeight: '1.6em' }}>Sanluis is evolving into a digital automotive ecosystem that simplifies how people buy, sell, and maintain vehicles across Africa — combining convenience, technology, and trust.</p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ background: 'url("https://cdn-icons-png.flaticon.com/512/5610/5610944.png") no-repeat left center', backgroundSize: '20px', paddingLeft: '30px', marginBottom: '10px', color: '#333', lineHeight: '1.6em' }}>Smart car marketplace with 100% verified users</li>
            <li style={{ background: 'url("https://cdn-icons-png.flaticon.com/512/5610/5610944.png") no-repeat left center', backgroundSize: '20px', paddingLeft: '30px', marginBottom: '10px', color: '#333', lineHeight: '1.6em' }}>AI-powered pricing and vehicle recommendation tools</li>
            <li style={{ background: 'url("https://cdn-icons-png.flaticon.com/512/5610/5610944.png") no-repeat left center', backgroundSize: '20px', paddingLeft: '30px', marginBottom: '10px', color: '#333', lineHeight: '1.6em' }}>Integrated financing and insurance solutions</li>
            <li style={{ background: 'url("https://cdn-icons-png.flaticon.com/512/5610/5610944.png") no-repeat left center', backgroundSize: '20px', paddingLeft: '30px', marginBottom: '10px', color: '#333', lineHeight: '1.6em' }}>Mobile-first and hyper-personalized user experiences</li>
            <li style={{ background: 'url("https://cdn-icons-png.flaticon.com/512/5610/5610944.png") no-repeat left center', backgroundSize: '20px', paddingLeft: '30px', marginBottom: '10px', color: '#333', lineHeight: '1.6em' }}>Seamless access to spare parts, accessories, and maintenance services</li>
          </ul>
          <p style={{ color: '#333', lineHeight: '1.6em' }}>With these innovations, Sanluis is shaping the future of mobility — empowering customers, dealers, and partners with smarter, faster, and safer automotive solutions across Africa.</p>
        </div>
      </div>

    
    </div>
  );
}

export default About;