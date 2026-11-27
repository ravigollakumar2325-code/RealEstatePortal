import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { FaChartPie, FaBuilding, FaEnvelopeOpenText, FaUsers, FaTrash, FaPhone, FaSignOutAlt, FaSun, FaMoon, FaExchangeAlt, FaUserCircle, FaPlus, FaCheck } from 'react-icons/fa';

const Dashboard = () => {
  const { user, userRole, properties, addProperty, deleteProperty, enquiries, updateEnquiryStatus, logout, theme, setTheme, isRTL, setIsRTL } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const [newProp, setNewProp] = useState({ title: '', location: '', price: '', type: 'Apartment', beds: '', baths: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    addProperty({ ...newProp, price: Number(newProp.price) });
    setNewProp({ title: '', location: '', price: '', type: 'Apartment', beds: '', baths: '' });
    setActiveTab('properties');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = userRole === 'admin' ? [
    { id: 'overview', icon: <FaChartPie />, name: "Overview" },
    { id: 'properties', icon: <FaBuilding />, name: "Properties (CRUD)" },
    { id: 'enquiries', icon: <FaEnvelopeOpenText />, name: "Client Leads" },
    { id: 'agents', icon: <FaUsers />, name: "Manage Agents" },
  ] : [
    { id: 'overview', icon: <FaChartPie />, name: "My Overview" },
    { id: 'properties', icon: <FaBuilding />, name: "My Listings" },
    { id: 'enquiries', icon: <FaEnvelopeOpenText />, name: "My Leads" },
  ];

  return (
    <div className="d-flex bg-body">
      <div className="d-none d-md-block bg-body-tertiary border-end p-3 sticky-top" style={{ width: '280px', height: '100vh' }}>
        <div className="d-flex flex-column h-100">
          <h5 className="fw-bold mb-4 text-center text-primary text-uppercase mt-3">{userRole} PANEL</h5>
          <ul className="nav flex-column gap-1 flex-grow-1">
            {menuItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <button className={`sidebar-btn d-flex align-items-center gap-3 ${activeTab === item.id ? 'active' : 'text-body'}`} onClick={() => setActiveTab(item.id)}>
                  {item.icon} {item.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-3 border-top">
            <button className="sidebar-btn d-flex align-items-center gap-2 text-danger fw-bold" onClick={handleLogout}><FaSignOutAlt /> Sign Out</button>
          </div>
        </div>
      </div>

      <div className="flex-grow-1" style={{ height: '100vh', overflowY: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom bg-body-tertiary sticky-top">
          <h4 className="fw-bold m-0 text-capitalize">Welcome, {user?.name}</h4>
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-secondary btn-sm rounded-circle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <FaMoon /> : <FaSun />}</button>
            <button className="btn btn-outline-secondary btn-sm rounded-pill px-3" onClick={() => setIsRTL(!isRTL)}><FaExchangeAlt /> {isRTL ? 'RTL' : 'LTR'}</button>
            <div className="dropdown">
              <button className="btn btn-dark btn-sm dropdown-toggle rounded-pill px-3 d-flex align-items-center gap-2" data-bs-toggle="dropdown"><FaUserCircle size={18} /> {userRole}</button>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0"><li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}><FaSignOutAlt className="me-1" /> Sign Out</button></li></ul>
            </div>
          </div>
        </div>

        <div className="p-4">
          {activeTab === 'overview' && (
            <>
              <div className="row g-4 mb-4">
                <div className="col-md-3"><div className="card bg-primary text-white border-0 shadow-sm rounded-4 p-4"><h6>Total Properties</h6><h2 className="fw-bold m-0">{properties.length}</h2></div></div>
                <div className="col-md-3"><div className="card bg-success text-white border-0 shadow-sm rounded-4 p-4"><h6>Active Leads</h6><h2 className="fw-bold m-0">{enquiries.filter(e => e.status === 'New').length}</h2></div></div>
                <div className="col-md-3"><div className="card bg-warning text-dark border-0 shadow-sm rounded-4 p-4"><h6>Revenue Est.</h6><h2 className="fw-bold m-0">₹14.5 Cr</h2></div></div>
                <div className="col-md-3"><div className="card bg-info text-white border-0 shadow-sm rounded-4 p-4"><h6>{userRole === 'admin' ? 'Total Agents' : 'My Closed Deals'}</h6><h2 className="fw-bold m-0">{userRole === 'admin' ? '12' : '5'}</h2></div></div>
              </div>

              <div className="row g-4">
                <div className="col-lg-7">
                  <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-header bg-body-tertiary border-bottom py-3"><h6 className="m-0 fw-bold">Recent Client Leads</h6></div>
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">
                        <thead className="table-light"><tr><th>Client</th><th>Phone</th><th>Status</th></tr></thead>
                        <tbody>
                          {enquiries.slice(0, 4).map(e => (
                            <tr key={e.id}><td className="fw-bold">{e.clientName}</td><td>{e.phone}</td><td><span className={`badge ${e.status === 'New' ? 'bg-warning text-dark' : 'bg-success'}`}>{e.status}</span></td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-header bg-body-tertiary border-bottom py-3"><h6 className="m-0 fw-bold">Property Type Distribution</h6></div>
                    <div className="card-body">
                      <div className="mb-3"><div className="d-flex justify-content-between small fw-bold mb-1"><span>Apartments</span><span>60%</span></div><div className="progress" style={{ height: '6px' }}><div className="progress-bar bg-primary" style={{ width: '60%' }}></div></div></div>
                      <div className="mb-3"><div className="d-flex justify-content-between small fw-bold mb-1"><span>Villas</span><span>25%</span></div><div className="progress" style={{ height: '6px' }}><div className="progress-bar bg-success" style={{ width: '25%' }}></div></div></div>
                      <div><div className="d-flex justify-content-between small fw-bold mb-1"><span>Commercial</span><span>15%</span></div><div className="progress" style={{ height: '6px' }}><div className="progress-bar bg-warning" style={{ width: '15%' }}></div></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'properties' && (
            <>
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-body-tertiary">
                <h6 className="fw-bold mb-3">Add New Property</h6>
                <form onSubmit={handleAdd} className="row g-2">
                  <div className="col-md-3"><input type="text" className="form-control" placeholder="Title" required onChange={e => setNewProp({ ...newProp, title: e.target.value })} /></div>
                  <div className="col-md-3"><input type="text" className="form-control" placeholder="Location" required onChange={e => setNewProp({ ...newProp, location: e.target.value })} /></div>
                  <div className="col-md-2"><input type="number" className="form-control" placeholder="Price (₹)" required onChange={e => setNewProp({ ...newProp, price: e.target.value })} /></div>
                  <div className="col-md-1"><input type="number" className="form-control" placeholder="Beds" required onChange={e => setNewProp({ ...newProp, beds: e.target.value })} /></div>
                  <div className="col-md-1"><input type="number" className="form-control" placeholder="Baths" required onChange={e => setNewProp({ ...newProp, baths: e.target.value })} /></div>
                  <div className="col-md-2"><button type="submit" className="btn btn-primary w-100">Add</button></div>
                </form>
              </div>
              <div className="table-responsive bg-body rounded-4 shadow-sm border">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light"><tr><th>Property</th><th>Location</th><th>Price</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {properties.map(p => (
                      <tr key={p.id}>
                        <td><div className="d-flex align-items-center gap-2"><img src={p.image} width="50" height="50" className="rounded object-fit-cover" alt="" /><span className="fw-bold">{p.title}</span></div></td>
                        <td>{p.location}</td><td className="text-success fw-bold">₹{(p.price / 100000).toFixed(2)} L</td>
                        <td><span className={`badge ${p.status === 'Available' ? 'bg-success' : 'bg-danger'}`}>{p.status}</span></td>
                        <td><button className="btn btn-sm btn-outline-danger" onClick={() => deleteProperty(p.id)}><FaTrash /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'enquiries' && (
            <div className="row g-4">
              {enquiries.map(enq => (
                <div className="col-md-6 col-lg-4" key={enq.id}>
                  <div className="card border-0 shadow-sm rounded-4 h-100 bg-body-tertiary">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 className="fw-bold text-primary m-0">{enq.clientName}</h6>
                        <span className={`badge ${enq.status === 'New' ? 'bg-warning text-dark' : enq.status === 'Closed' ? 'bg-secondary' : 'bg-success'}`}>{enq.status}</span>
                      </div>
                      <p className="small text-muted mb-2"><FaPhone className="me-2" /> {enq.phone}</p>
                      <p className="small fst-italic border-start border-3 ps-2 mb-3">"{enq.message}"</p>

                      {enq.status === 'New' && (
                        <button className="btn btn-sm btn-primary w-100 rounded-pill" onClick={() => updateEnquiryStatus(enq.id, 'Contacted')}>Mark as Contacted</button>
                      )}
                      {enq.status === 'Contacted' && (
                        <button className="btn btn-sm btn-success w-100 rounded-pill" onClick={() => updateEnquiryStatus(enq.id, 'Closed')}><FaCheck className="me-1" /> Close Deal</button>


                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'agents' && userRole === 'admin' && (
            <div className="table-responsive bg-body rounded-4 shadow-sm border">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Agent Name</th><th>Phone</th><th>Listings</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td className="fw-bold">Priya Sharma</td><td>9876543210</td><td>12</td><td><span className="badge bg-success">Active</span></td></tr>
                  <tr><td className="fw-bold">Rajesh Kumar</td><td>8765432109</td><td>8</td><td><span className="badge bg-success">Active</span></td></tr>
                  <tr><td className="fw-bold">Amit Patel</td><td>7654321098</td><td>5</td><td><span className="badge bg-warning text-dark">On Leave</span></td></tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
