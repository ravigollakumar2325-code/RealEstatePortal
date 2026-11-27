import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUserFriends, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-body" id="home">
      <div className="position-relative d-flex align-items-center" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center', height: '75vh', minHeight: '600px' }}>
        <div className="container-fluid px-4 px-lg-5 text-white pb-5">
          <div className="row"><div className="col-lg-7">
            <span className="badge bg-warning text-dark fw-bold mb-3 px-3 py-2 rounded-pill">50+ CITIES • PREMIUM HOMES</span>
            <h1 className="display-2 fw-bold mb-3 lh-sm" style={{ fontFamily: 'serif' }}>Go beyond <br /> the ordinary.</h1>
            <p className="lead fs-4 mb-4 fw-medium" style={{ maxWidth: '600px' }}>Handcrafted real estate experiences, led by experts who call these places home.</p>
          </div></div>
        </div>
        <div className="position-absolute bottom-0 start-50 translate-middle-x w-100 px-3 px-md-5" style={{ marginBottom: '-50px', zIndex: 10 }}>
          <div className="bg-body rounded-4 shadow-lg p-3 border">
            <div className="row g-3 align-items-center">
              <div className="col-md-4 border-end"><label className="text-muted small fw-bold ms-2">Where to?</label><div className="d-flex align-items-center px-2"><FaMapMarkerAlt className="text-muted me-2" /><input type="text" className="form-control border-0 shadow-none bg-transparent" placeholder="Search locations in India..." /></div></div>
              <div className="col-md-3 border-end"><label className="text-muted small fw-bold ms-2">Property Type</label><div className="d-flex align-items-center px-2"><FaCalendarAlt className="text-muted me-2" /><select className="form-select border-0 shadow-none bg-transparent"><option>Any Type</option><option>Apartment</option><option>Villa</option></select></div></div>
              <div className="col-md-3"><label className="text-muted small fw-bold ms-2">Budget</label><div className="d-flex align-items-center px-2"><FaUserFriends className="text-muted me-2" /><select className="form-select border-0 shadow-none bg-transparent"><option>Any Price</option><option>Under ₹50 Lakhs</option><option>₹50L - ₹1 Cr</option></select></div></div>
              <div className="col-md-2"><Link to="/dashboard" className="btn btn-warning w-100 py-3 rounded-3 fw-bold text-dark"><FaSearch /> Search</Link></div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5 pt-5 pb-5 border-bottom">
        <div className="row text-center mt-4">
          <div className="col-6 col-md-3 mb-3"><h3 className="fw-bold m-0">4.9 / 5</h3><small className="text-muted">Client Rating</small></div>
          <div className="col-6 col-md-3 mb-3"><h3 className="fw-bold m-0">12,000+</h3><small className="text-muted">Properties Listed</small></div>
          <div className="col-6 col-md-3 mb-3"><h3 className="fw-bold m-0">500+</h3><small className="text-muted">Expert Agents</small></div>
          <div className="col-6 col-md-3 mb-3"><h3 className="fw-bold m-0">100%</h3><small className="text-muted">Verified Listings</small></div>
        </div>
      </div>

      <div className="container py-5" id="services">
        <h2 className="fw-bold text-center mb-5" style={{ fontFamily: 'serif' }}>Our Services</h2>
        <div className="row g-4 text-center">
          <div className="col-md-4"><div className="p-4 bg-body-tertiary rounded-4 shadow-sm h-100 border hover-card"><FaCheckCircle size={40} className="text-primary mb-3" /><h5 className="fw-bold">Buy a Property</h5><p className="text-muted small">Explore thousands of verified listings across India.</p></div></div>
          <div className="col-md-4"><div className="p-4 bg-body-tertiary rounded-4 shadow-sm h-100 border hover-card"><FaCheckCircle size={40} className="text-primary mb-3" /><h5 className="fw-bold">Sell a Property</h5><p className="text-muted small">List your property and reach millions of potential buyers.</p></div></div>
          <div className="col-md-4"><div className="p-4 bg-body-tertiary rounded-4 shadow-sm h-100 border hover-card"><FaCheckCircle size={40} className="text-primary mb-3" /><h5 className="fw-bold">Rent & Lease</h5><p className="text-muted small">Find the perfect rental home or commercial space.</p></div></div>
        </div>
      </div>

      <div className="bg-body-tertiary py-5" id="gallery">
        <div className="container">
          <h2 className="fw-bold text-center mb-5" style={{ fontFamily: 'serif' }}>Premium Gallery</h2>
          <div className="row g-4">
            <div className="col-md-4"><img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-sm hover-card" alt="Gallery 1" style={{ height: '250px', width: '100%', objectFit: 'cover' }} /></div>
            <div className="col-md-4"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-sm hover-card" alt="Gallery 2" style={{ height: '250px', width: '100%', objectFit: 'cover' }} /></div>
            <div className="col-md-4"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-sm hover-card" alt="Gallery 3" style={{ height: '250px', width: '100%', objectFit: 'cover' }} /></div>
            <div className="col-md-4"><img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-sm hover-card" alt="Gallery 4" style={{ height: '250px', width: '100%', objectFit: 'cover' }} /></div>
            <div className="col-md-4"><img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-sm hover-card" alt="Gallery 5" style={{ height: '250px', width: '100%', objectFit: 'cover' }} /></div>
            <div className="col-md-4"><img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-sm hover-card" alt="Gallery 6" style={{ height: '250px', width: '100%', objectFit: 'cover' }} /></div>
          </div>
        </div>
      </div>

      <div className="container py-5" id="about">
        <div className="row align-items-center g-5">
          <div className="col-md-6">
            <h2 className="fw-bold mb-4" style={{ fontFamily: 'serif' }}>About PrimeEstates</h2>
            <p className="lead text-muted mb-4">We are India's premier real estate platform, connecting discerning buyers with extraordinary properties.</p>
            <p className="text-muted mb-4">With over a decade of experience, our team of local experts ensures every transaction is seamless, secure, and tailored to your lifestyle. From luxury apartments in Mumbai to modern villas in Bengaluru, we redefine the way you find your dream home.</p>
            <button className="btn btn-dark fw-bold px-4 rounded-pill">Contact Our Experts</button>
          </div>
          <div className="col-md-6"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1080&auto=format&fit=crop" className="img-fluid rounded-4 shadow-lg" alt="About Team" /></div>
        </div>
      </div>
    </div>
  );
};
export default Home;
