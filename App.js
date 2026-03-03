import React, { useState } from 'react';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userFirstName, setUserFirstName] = useState('');
  const [userLastName, setUserLastName] = useState('');
  const [accountType, setAccountType] = useState(null); // 'buyer' or 'seller'
  const [accountMode, setAccountMode] = useState('login'); // 'login' or 'signup'
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [buyerTab, setBuyerTab] = useState(true); // true for buyer, false for seller
  
  // Signup form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupStep, setSignupStep] = useState(1); // 1: form, 2: otp
  
  // Seller signup fields
  const [companyName, setCompanyName] = useState('');
  const [address, setAddress] = useState('');
  const [registeredName, setRegisteredName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  
  // Seller dashboard state
  const [sellerTab, setSellerTab] = useState('details');
  const [sellerProducts] = useState([
    { id: 1, name: 'Brake Pads', price: '₹899', stock: 45 },
    { id: 2, name: 'Air Filter', price: '₹499', stock: 120 },
    { id: 3, name: 'Chain Sprocket', price: '₹1299', stock: 18 },
  ]);
  const [sellerSoldItems] = useState([
    { id: 'S001', product: 'Brake Pads', date: '2026-02-20', amount: '₹2695', qty: 3 },
    { id: 'S002', product: 'Air Filter', date: '2026-02-25', amount: '₹1498', qty: 3 },
    { id: 'S003', product: 'Chain Sprocket', date: '2026-03-01', amount: '₹1299', qty: 1 },
  ]);
  const [bankDetails, setBankDetails] = useState({
    accountHolder: 'ABC Trading Pvt Ltd',
    accountNumber: '1234567890',
    ifsc: 'HDFC0001234',
    bankName: 'HDFC Bank',
  });
  
  // Mock seller statistics
  const [sellerStats] = useState({
    totalSold: 7,
    totalRevenue: '₹5492',
    totalOrders: 7,
    rating: 4.8,
  });
  
  // Mock orders for buyer profile
  const [orders] = useState([
    {
      id: 'ORD001',
      product: 'Brake Pads',
      date: '2026-02-15',
      price: '₹899',
      status: 'Delivered',
    },
    {
      id: 'ORD002',
      product: 'Air Filter',
      date: '2026-02-10',
      price: '₹499',
      status: 'Delivered',
    },
    {
      id: 'ORD003',
      product: 'Chain Sprocket',
      date: '2026-03-01',
      price: '₹1299',
      status: 'In Transit',
    },
  ]);

  const handleSignup = () => {
    if (!firstName.trim()) {
      alert('Please enter first name');
      return;
    }
    if (!lastName.trim()) {
      alert('Please enter last name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      alert('Please enter a valid email');
      return;
    }
    if (!password) {
      alert('Please enter password');
      return;
    }
    if (password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (phone.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    
    // Move to OTP step
    setSignupStep(2);
  };

  const handleLogin = () => {
    if (phone.length === 10) {
      setScreen('otp');
    } else {
      alert('Please enter a 10-digit phone number');
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setIsAuthenticated(true);
      if (accountMode === 'signup' && accountType === 'buyer') {
        // For buyer signup
        setUserFirstName(firstName);
        setUserLastName(lastName);
        setUserEmail(email);
        setUserName(`${firstName} ${lastName}`);
        setScreen('profile');
      } else if (accountMode === 'signup' && accountType === 'seller') {
        // For seller signup
        setUserName(registeredName);
        setUserEmail(sellerEmail);
        setScreen('seller_dashboard');
      } else {
        // For login
        setUserFirstName('Guest');
        setUserLastName('Buyer');
        setUserEmail('guest@rydrvault.com');
        setUserName('Guest Buyer');
        setScreen(accountType === 'buyer' ? 'profile' : 'seller_dashboard');
      }
      setShowAccountModal(false);
      setPhone('');
      setOtp('');
      setAccountType(null);
      setAccountMode('login');
      // Reset signup form
      setFirstName('');
      setLastName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setSignupStep(1);
    } else {
      alert('Please enter a 6-digit OTP');
    }
  };

  const handleLogout = () => {
    setPhone('');
    setOtp('');
    setIsAuthenticated(false);
    setUserName('');
    setUserEmail('');
    setUserFirstName('');
    setUserLastName('');
    setShowAccountModal(false);
    setAccountType(null);
    setAccountMode('login');
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setSignupStep(1);
    setScreen('home');
  };

  const closeAccountModal = () => {
    setShowAccountModal(false);
    setAccountType(null);
    setAccountMode('login');
    setPhone('');
    setOtp('');
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setSignupStep(1);
    setCompanyName('');
    setAddress('');
    setRegisteredName('');
    setSellerEmail('');
    setSellerPhone('');
    setBuyerTab(true);
  };

  const handleSellerSignup = () => {
    if (!companyName.trim()) {
      alert('Please enter company name');
      return;
    }
    if (!address.trim()) {
      alert('Please enter address');
      return;
    }
    if (!registeredName.trim()) {
      alert('Please enter company registered name');
      return;
    }
    if (!sellerEmail.trim() || !sellerEmail.includes('@')) {
      alert('Please enter a valid email');
      return;
    }
    if (sellerPhone.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    
    // Move to OTP step
    setSignupStep(2);
    setPhone(sellerPhone);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: 'system-ui, -apple-system',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        backgroundColor: '#000000',
        padding: '20px',
        boxShadow: '0 0 20px rgba(255, 140, 0, 0.3)',
        borderRadius: '8px',
      }}>
        {screen === 'login' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#FF8C00',
              marginBottom: '30px',
            }}>🏢</div>
            <h1 style={{ color: '#FF8C00', marginBottom: '30px' }}>RYDRVAULT</h1>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', textAlign: 'left', color: '#999' }}>
                Phone Number
              </label>
              <input
                type="tel"
                maxLength="10"
                placeholder="Enter 10-digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333333',
                  color: '#ffffff',
                  borderRadius: '6px',
                  fontSize: '16px',
                }}
              />
            </div>

            <button
              onClick={handleLogin}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#FF8C00',
                color: '#000000',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '20px',
              }}
            >
              Send OTP
            </button>
          </div>
        )}

        {screen === 'otp' && (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ color: '#FF8C00', marginBottom: '20px' }}>Verify OTP</h2>
            <p style={{ color: '#999', marginBottom: '20px' }}>
              Sent to +91 {phone}
            </p>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', textAlign: 'left', color: '#999' }}>
                OTP Code
              </label>
              <input
                type="text"
                maxLength="6"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333333',
                  color: '#ffffff',
                  borderRadius: '6px',
                  fontSize: '16px',
                }}
              />
            </div>

            <button
              onClick={handleVerifyOTP}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#FF8C00',
                color: '#000000',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '20px',
              }}
            >
              Verify OTP
            </button>

            <button
              onClick={() => setScreen('login')}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: 'transparent',
                color: '#FF8C00',
                border: '1px solid #FF8C00',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '12px',
              }}
            >
              Back
            </button>
          </div>
        )}

        {screen === 'home' && (
          <div style={{
            minHeight: '100vh',
            backgroundColor: '#000000',
            backgroundImage: `
              linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.85) 100%),
              radial-gradient(circle at 20% 50%, rgba(255, 140, 0, 0.08) 0%, transparent 50%),
              radial-gradient(circle at 80% 30%, rgba(255, 140, 0, 0.05) 0%, transparent 50%)
            `,
            backgroundAttachment: 'fixed',
            position: 'relative',
            overflow: 'auto',
          }}>
            {/* Decorative bike elements background */}
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: 'none',
              zIndex: 1,
              overflow: 'hidden',
            }}>
              {/* Bike pattern overlay with gradients */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `
                  repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 200px,
                    rgba(255, 140, 0, 0.02) 200px,
                    rgba(255, 140, 0, 0.02) 400px
                  ),
                  repeating-linear-gradient(
                    -45deg,
                    transparent,
                    transparent 200px,
                    rgba(255, 140, 0, 0.01) 200px,
                    rgba(255, 140, 0, 0.01) 400px
                  )
                `,
              }} />

              {/* Decorative bike icons */}
              <div style={{
                position: 'absolute',
                top: '10%',
                left: '5%',
                fontSize: '120px',
                opacity: 0.03,
                transform: 'rotate(-15deg)',
              }}>
                🏍
              </div>
              <div style={{
                position: 'absolute',
                top: '50%',
                right: '10%',
                fontSize: '150px',
                opacity: 0.04,
                transform: 'rotate(25deg)',
              }}>
                🏍
              </div>
              <div style={{
                position: 'absolute',
                bottom: '20%',
                left: '15%',
                fontSize: '100px',
                opacity: 0.02,
                transform: 'rotate(-30deg)',
              }}>
                🏍
              </div>
              <div style={{
                position: 'absolute',
                top: '70%',
                right: '5%',
                fontSize: '80px',
                opacity: 0.035,
                transform: 'rotate(40deg)',
              }}>
                🏍
              </div>
            </div>

            {/* Content wrapper with higher z-index */}
            <div style={{
              position: 'relative',
              zIndex: 2,
              padding: '0 20px',
            }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px',
              paddingBottom: '20px',
              borderBottom: '1px solid #333333',
            }}>
              <div>
                {isAuthenticated ? (
                  <>
                    <h2 style={{ color: '#FF8C00', margin: '0 0 5px 0' }}>
                      Welcome, {userName}!
                    </h2>
                  </>
                ) : (
                  <h2 style={{ color: '#FF8C00', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>
                    RYDRVAULT
                  </h2>
                )}
              </div>
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#FF8C00',
                    color: '#000000',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => setShowAccountModal(true)}
                  style={{
                    width: '40px',
                    height: '40px',
                    padding: 0,
                    backgroundColor: '#FF8C00',
                    color: '#000000',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  title="Account"
                >
                  ⚙
                </button>
              )}
            </div>

            {/* Search Bar */}
            <div style={{
              marginBottom: '20px',
            }}>
              <div style={{
                padding: '12px',
                backgroundColor: '#1a1a1a',
                border: '1px solid #333333',
                borderRadius: '6px',
                color: '#999',
                textAlign: 'center',
              }}>
                🔍 Search spare parts...
              </div>
            </div>

            {/* Banner */}
            <div style={{
              backgroundColor: '#FF8C00',
              color: '#000000',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
              textAlign: 'center',
            }}>
              <h3 style={{ margin: '0 0 8px 0' }}>Special Offer!</h3>
              <p style={{ margin: 0 }}>Get 20% off on all parts</p>
            </div>

            {/* Categories */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ color: '#FF8C00', marginBottom: '15px' }}>Categories</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                {[
                  { name: 'Engine Parts', icon: '⚙️' },
                  { name: 'Brakes', icon: '🛑' },
                  { name: 'Wheels & Tyres', icon: '🛞' },
                  { name: 'Lights', icon: '💡' },
                  { name: 'Mirrors', icon: '🪞' },
                  { name: 'Accessories', icon: '🎒' },
                ].map((cat, i) => (
                  <div key={i} style={{
                    padding: '15px',
                    backgroundColor: '#1a1a1a',
                    borderRadius: '6px',
                    border: '1px solid #333333',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#262626';
                    e.currentTarget.style.borderColor = '#FF8C00';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1a1a1a';
                    e.currentTarget.style.borderColor = '#333333';
                  }}
                  >
                    <div style={{ fontSize: '28px', marginBottom: '8px' }}>{cat.icon}</div>
                    <div style={{ fontSize: '12px', color: '#999' }}>{cat.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Products */}
            <div style={{ marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ color: '#FF8C00', margin: 0 }}>Featured Products</h3>
                <a href="#" style={{ color: '#FF8C00', fontSize: '14px', textDecoration: 'none' }}>See all →</a>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { name: 'Brake Pads', price: '₹899', rating: 4.5, image: '🔴' },
                  { name: 'Air Filter', price: '₹499', rating: 4.8, image: '🟤' },
                  { name: 'Spark Plug', price: '₹199', rating: 4.2, image: '⚪' },
                  { name: 'Chain Sprocket', price: '₹1299', rating: 4.6, image: '⚙️' },
                ].map((product, i) => (
                  <div key={i} style={{
                    padding: '15px',
                    backgroundColor: '#1a1a1a',
                    borderRadius: '6px',
                    border: '1px solid #333333',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#262626';
                    e.currentTarget.style.borderColor = '#FF8C00';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1a1a1a';
                    e.currentTarget.style.borderColor = '#333333';
                  }}
                  >
                    <div style={{ fontSize: '32px', marginBottom: '10px', textAlign: 'center' }}>{product.image}</div>
                    <h4 style={{ color: '#fff', margin: '0 0 8px 0', fontSize: '14px' }}>{product.name}</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                      <span style={{ color: '#FF8C00', fontWeight: 'bold' }}>{product.price}</span>
                      <span style={{ color: '#999' }}>⭐ {product.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              {[
                { icon: '📦', title: 'Fast Delivery', text: 'Within 24 hours' },
                { icon: '🛡️', title: 'Genuine Parts', text: '100% authentic' },
                { icon: '💰', title: 'Best Price', text: 'Guaranteed' },
              ].map((info, i) => (
                <div key={i} style={{
                  padding: '15px',
                  backgroundColor: '#1a1a1a',
                  borderRadius: '6px',
                  border: '1px solid #333333',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>{info.icon}</div>
                  <h4 style={{ color: '#FF8C00', margin: '0 0 5px 0', fontSize: '12px' }}>{info.title}</h4>
                  <p style={{ color: '#999', margin: 0, fontSize: '11px' }}>{info.text}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              textAlign: 'center',
              paddingTop: '20px',
              borderTop: '1px solid #333333',
              color: '#999',
              fontSize: '12px',
            }}>
              © 2026 RYDRVAULT. All rights reserved.
            </div>
            </div>
          </div>
        )}

        {/* Profile Screen */}
        {screen === 'profile' && isAuthenticated && (
          <div style={{
            height: '100%',
            backgroundColor: '#000000',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              backgroundColor: '#1a1a1a',
              borderBottom: '1px solid #333333',
              flexShrink: 0,
            }}>
              <h2 style={{ color: '#FF8C00', margin: 0, fontSize: '24px' }}>My Account</h2>
              <button
                onClick={() => setScreen('home')}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#FF8C00',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Browse Products
              </button>
            </div>

            <div style={{
              flex: 1,
              overflow: 'auto',
              padding: '20px',
            }}>
              {/* Profile Section */}
              <div style={{
                backgroundColor: '#1a1a1a',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '20px',
                border: '1px solid #333333',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '20px',
                }}>
                  <div style={{
                    fontSize: '48px',
                    width: '80px',
                    height: '80px',
                    borderRadius: '8px',
                    backgroundColor: '#000000',
                    border: '2px solid #FF8C00',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '16px',
                    flexShrink: 0,
                    fontSize: '32px',
                    fontWeight: 'bold',
                    color: '#FF8C00',
                  }}>
                    RV
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ color: '#FF8C00', margin: '0 0 8px 0' }}>
                      {userFirstName} {userLastName}
                    </h3>
                    <p style={{ color: '#999', margin: 0, fontSize: '14px' }}>
                      {userEmail}
                    </p>
                  </div>
                </div>
              </div>

              {/* My Orders Section */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{
                  color: '#FF8C00',
                  marginBottom: '16px',
                  fontSize: '18px',
                }}>
                  📦 My Orders
                </h3>

                {orders.map((order) => (
                  <div
                    key={order.id}
                    style={{
                      backgroundColor: '#1a1a1a',
                      borderRadius: '8px',
                      padding: '16px',
                      marginBottom: '12px',
                      border: '1px solid #333333',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '8px',
                    }}>
                      <h4 style={{ color: '#fff', margin: 0, fontSize: '14px' }}>
                        {order.product}
                      </h4>
                      <span style={{
                        color: order.status === 'Delivered' ? '#4CAF50' : '#FF9800',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: order.status === 'Delivered' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 152, 0, 0.1)',
                        padding: '4px 12px',
                        borderRadius: '4px',
                      }}>
                        {order.status}
                      </span>
                    </div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '12px',
                      color: '#999',
                    }}>
                      <span>Order ID: {order.id}</span>
                      <span>{order.date}</span>
                    </div>
                    <div style={{
                      marginTop: '8px',
                      paddingTop: '8px',
                      borderTop: '1px solid #333333',
                      textAlign: 'right',
                      color: '#FF8C00',
                      fontSize: '14px',
                      fontWeight: 'bold',
                    }}>
                      {order.price}
                    </div>
                  </div>
                ))}
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: '#FF8C00',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  marginTop: '20px',
                }}
              >
                Logout
              </button>

              {/* Footer */}
              <div style={{
                textAlign: 'center',
                marginTop: '20px',
                paddingTop: '20px',
                borderTop: '1px solid #333333',
                color: '#999',
                fontSize: '12px',
              }}>
                © 2026 RYDRVAULT. All rights reserved.
              </div>
            </div>
          </div>
        )}

        {/* Seller Dashboard */}
        {screen === 'seller_dashboard' && isAuthenticated && (
          <div style={{
            minHeight: '100vh',
            backgroundColor: '#000000',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              backgroundColor: '#1a1a1a',
              borderBottom: '1px solid #333333',
              flexShrink: 0,
            }}>
              <h2 style={{ color: '#FF8C00', margin: 0, fontSize: '24px' }}>Seller Dashboard</h2>
              <button
                onClick={() => setScreen('home')}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#FF8C00',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Home
              </button>
            </div>

            {/* Navigation Tabs */}
            <div style={{
              display: 'flex',
              overflow: 'auto',
              backgroundColor: '#1a1a1a',
              borderBottom: '1px solid #333333',
              flexShrink: 0,
            }}>
              {['details', 'products', 'add_product', 'sold', 'stock', 'bank', 'statistics'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSellerTab(tab)}
                  style={{
                    padding: '12px 16px',
                    backgroundColor: sellerTab === tab ? '#FF8C00' : 'transparent',
                    color: sellerTab === tab ? '#000000' : '#999',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    whiteSpace: 'nowrap',
                    borderBottom: sellerTab === tab ? '3px solid #FF8C00' : 'none',
                  }}
                >
                  {tab === 'details' && '👤 Details'}
                  {tab === 'products' && '📦 Products'}
                  {tab === 'add_product' && '➕ Add Product'}
                  {tab === 'sold' && '✅ Sold Items'}
                  {tab === 'stock' && '📊 Stock'}
                  {tab === 'bank' && '🏦 Bank Account'}
                  {tab === 'statistics' && '📈 Statistics'}
                </button>
              ))}
            </div>

            {/* Content */}
            <div style={{
              flex: 1,
              overflow: 'auto',
              padding: '20px',
            }}>
              {/* Account Details Tab */}
              {sellerTab === 'details' && (
                <div style={{
                  backgroundColor: '#1a1a1a',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #333333',
                }}>
                  <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Company Details</h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                  }}>
                    <div>
                      <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Company Name</p>
                      <p style={{ color: '#fff', margin: 0, fontWeight: 'bold' }}>{companyName || 'N/A'}</p>
                    </div>
                    <div>
                      <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Registered Name</p>
                      <p style={{ color: '#fff', margin: 0, fontWeight: 'bold' }}>{registeredName || 'N/A'}</p>
                    </div>
                    <div>
                      <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Email</p>
                      <p style={{ color: '#fff', margin: 0 }}>{userEmail}</p>
                    </div>
                    <div>
                      <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Mobile</p>
                      <p style={{ color: '#fff', margin: 0 }}>+91 {phone}</p>
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Address</p>
                      <p style={{ color: '#fff', margin: 0 }}>{address || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Products List Tab */}
              {sellerTab === 'products' && (
                <div>
                  <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Your Products</h3>
                  {sellerProducts.map((product) => (
                    <div
                      key={product.id}
                      style={{
                        backgroundColor: '#1a1a1a',
                        borderRadius: '8px',
                        padding: '16px',
                        marginBottom: '12px',
                        border: '1px solid #333333',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <h4 style={{ color: '#fff', margin: '0 0 4px 0' }}>{product.name}</h4>
                        <p style={{ color: '#999', margin: 0, fontSize: '14px' }}>Stock: {product.stock}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ color: '#FF8C00', fontWeight: 'bold', margin: '0 0 4px 0' }}>{product.price}</p>
                        <button style={{
                          padding: '6px 12px',
                          backgroundColor: '#FF8C00',
                          color: '#000000',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                        }}>
                          Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Product Tab */}
              {sellerTab === 'add_product' && (
                <div style={{
                  backgroundColor: '#1a1a1a',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #333333',
                }}>
                  <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Add New Product</h3>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#999',
                      fontSize: '14px',
                    }}>Product Name</label>
                    <input
                      type="text"
                      placeholder="Enter product name"
                      style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#000000',
                        border: '1px solid #333333',
                        color: '#ffffff',
                        borderRadius: '6px',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#999',
                      fontSize: '14px',
                    }}>Price</label>
                    <input
                      type="text"
                      placeholder="Enter price"
                      style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#000000',
                        border: '1px solid #333333',
                        color: '#ffffff',
                        borderRadius: '6px',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#999',
                      fontSize: '14px',
                    }}>Stock Quantity</label>
                    <input
                      type="number"
                      placeholder="Enter quantity"
                      style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#000000',
                        border: '1px solid #333333',
                        color: '#ffffff',
                        borderRadius: '6px',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  <button style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: '#FF8C00',
                    color: '#000000',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}>
                    Add Product
                  </button>
                </div>
              )}

              {/* Sold Items Tab */}
              {sellerTab === 'sold' && (
                <div>
                  <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Sold Items</h3>
                  {sellerSoldItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        backgroundColor: '#1a1a1a',
                        borderRadius: '8px',
                        padding: '16px',
                        marginBottom: '12px',
                        border: '1px solid #333333',
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px',
                      }}>
                        <h4 style={{ color: '#fff', margin: 0 }}>{item.product}</h4>
                        <span style={{ color: '#4CAF50', fontWeight: 'bold' }}>✓ Sold</span>
                      </div>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                        color: '#999',
                      }}>
                        <span>Order: {item.id}</span>
                        <span>Qty: {item.qty}</span>
                        <span>Date: {item.date}</span>
                      </div>
                      <div style={{
                        marginTop: '8px',
                        paddingTop: '8px',
                        borderTop: '1px solid #333333',
                        color: '#FF8C00',
                        fontWeight: 'bold',
                      }}>
                        Amount: {item.amount}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Stock Tab */}
              {sellerTab === 'stock' && (
                <div style={{
                  backgroundColor: '#1a1a1a',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #333333',
                }}>
                  <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Stock Status</h3>
                  {sellerProducts.map((product) => (
                    <div key={product.id} style={{ marginBottom: '16px' }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '8px',
                      }}>
                        <span style={{ color: '#fff' }}>{product.name}</span>
                        <span style={{ color: product.stock > 50 ? '#4CAF50' : product.stock > 20 ? '#FF9800' : '#FF5252' }}>
                          {product.stock} units
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        backgroundColor: '#333333',
                        borderRadius: '4px',
                        overflow: 'hidden',
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${Math.min(product.stock, 100)}%`,
                          backgroundColor: product.stock > 50 ? '#4CAF50' : product.stock > 20 ? '#FF9800' : '#FF5252',
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bank Account Tab */}
              {sellerTab === 'bank' && (
                <div style={{
                  backgroundColor: '#1a1a1a',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #333333',
                }}>
                  <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Bank Account Details</h3>
                  <div style={{ marginBottom: '16px' }}>
                    <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Account Holder</p>
                    <p style={{ color: '#fff', margin: '0 0 16px 0', fontWeight: 'bold' }}>{bankDetails.accountHolder}</p>

                    <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Account Number</p>
                    <p style={{ color: '#fff', margin: '0 0 16px 0' }}>{bankDetails.accountNumber}</p>

                    <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>IFSC Code</p>
                    <p style={{ color: '#fff', margin: '0 0 16px 0' }}>{bankDetails.ifsc}</p>

                    <p style={{ color: '#999', fontSize: '12px', margin: '0 0 4px 0' }}>Bank Name</p>
                    <p style={{ color: '#fff', margin: 0 }}>{bankDetails.bankName}</p>
                  </div>
                  <button style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: '#FF8C00',
                    color: '#000000',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}>
                    Update Bank Account
                  </button>
                </div>
              )}

              {/* Statistics Tab */}
              {sellerTab === 'statistics' && (
                <div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                    marginBottom: '20px',
                  }}>
                    <div style={{
                      backgroundColor: '#1a1a1a',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #333333',
                    }}>
                      <p style={{ color: '#999', margin: '0 0 8px 0', fontSize: '12px' }}>Total Items Sold</p>
                      <h2 style={{ color: '#FF8C00', margin: '0 0 8px 0', fontSize: '32px' }}>{sellerStats.totalSold}</h2>
                    </div>
                    <div style={{
                      backgroundColor: '#1a1a1a',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #333333',
                    }}>
                      <p style={{ color: '#999', margin: '0 0 8px 0', fontSize: '12px' }}>Total Revenue</p>
                      <h2 style={{ color: '#4CAF50', margin: '0 0 8px 0', fontSize: '32px' }}>{sellerStats.totalRevenue}</h2>
                    </div>
                    <div style={{
                      backgroundColor: '#1a1a1a',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #333333',
                    }}>
                      <p style={{ color: '#999', margin: '0 0 8px 0', fontSize: '12px' }}>Total Orders</p>
                      <h2 style={{ color: '#FF8C00', margin: '0 0 8px 0', fontSize: '32px' }}>{sellerStats.totalOrders}</h2>
                    </div>
                    <div style={{
                      backgroundColor: '#1a1a1a',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #333333',
                    }}>
                      <p style={{ color: '#999', margin: '0 0 8px 0', fontSize: '12px' }}>Rating</p>
                      <h2 style={{ color: '#FFD700', margin: '0 0 8px 0', fontSize: '32px' }}>⭐ {sellerStats.rating}</h2>
                    </div>
                  </div>
                  <div style={{
                    backgroundColor: '#1a1a1a',
                    borderRadius: '12px',
                    padding: '20px',
                    border: '1px solid #333333',
                  }}>
                    <h3 style={{ color: '#FF8C00', marginTop: 0 }}>Earnings Chart</h3>
                    <p style={{ color: '#999', marginTop: '16px', textAlign: 'center' }}>
                      📊 Detailed analytics coming soon
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Logout Button */}
            <div style={{
              padding: '16px',
              backgroundColor: '#1a1a1a',
              borderTop: '1px solid #333333',
              flexShrink: 0,
            }}>
              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#FF8C00',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Logout
              </button>
            </div>
          </div>
        )}

        {/* Account Modal */}
        {showAccountModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}>
            <div style={{
              width: '100%',
              maxWidth: '480px',
              height: '90vh',
              backgroundColor: '#000000',
              borderRadius: '16px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 0 30px rgba(255, 140, 0, 0.4)',
            }}>
              {/* Modal Header with Close Button */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                backgroundColor: '#1a1a1a',
                borderBottom: '1px solid #333333',
              }}>
                <h2 style={{ color: '#FF8C00', margin: 0, fontSize: '20px' }}>My Account</h2>
                <button
                  onClick={closeAccountModal}
                  style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#FF8C00',
                    fontSize: '24px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Tabs */}
              <div style={{
                display: 'flex',
                borderBottom: '1px solid #333333',
                backgroundColor: '#1a1a1a',
              }}>
                <button
                  onClick={() => setBuyerTab(true)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: buyerTab ? '#FF8C00' : 'transparent',
                    color: buyerTab ? '#000000' : '#999',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    borderBottom: buyerTab ? '3px solid #FF8C00' : 'none',
                  }}
                >
                  👤 Buyer Account
                </button>
                <button
                  onClick={() => setBuyerTab(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: !buyerTab ? '#FF8C00' : 'transparent',
                    color: !buyerTab ? '#000000' : '#999',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    borderBottom: !buyerTab ? '3px solid #FF8C00' : 'none',
                  }}
                >
                  🏪 Seller Account
                </button>
              </div>

              {/* Modal Content */}
              <div style={{
                flex: 1,
                overflow: 'auto',
                padding: '24px',
              }}>
                {/* Buyer Tab */}
                {buyerTab ? (
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      marginBottom: '24px',
                    }}>
                      <div style={{
                        fontSize: '48px',
                        backgroundColor: '#1a1a1a',
                        width: '80px',
                        height: '80px',
                        borderRadius: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        👤
                      </div>
                    </div>

                    <h3 style={{
                      color: '#FF8C00',
                      marginBottom: '16px',
                      textAlign: 'center',
                      fontSize: '18px',
                    }}>
                      {accountMode === 'login' ? 'Buyer Login' : 'Create Buyer Account'}
                    </h3>

                    {accountType === null ? (
                      <>
                        <p style={{
                          color: '#999',
                          textAlign: 'center',
                          marginBottom: '24px',
                          fontSize: '14px',
                        }}>
                          {accountMode === 'login'
                            ? 'Sign in to your buyer account'
                            : 'Create a new buyer account'}
                        </p>

                        {accountMode === 'signup' ? (
                          <>
                            {/* Signup Form */}
                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                First Name
                              </label>
                              <input
                                type="text"
                                placeholder="Enter first name"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Last Name
                              </label>
                              <input
                                type="text"
                                placeholder="Enter last name"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Email
                              </label>
                              <input
                                type="email"
                                placeholder="Enter email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Password
                              </label>
                              <input
                                type="password"
                                placeholder="Enter password (min 6 chars)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Confirm Password
                              </label>
                              <input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Mobile Number
                              </label>
                              <input
                                type="tel"
                                maxLength="10"
                                placeholder="Enter 10-digit number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <button
                              onClick={() => {
                                setAccountType('buyer');
                                handleSignup();
                              }}
                              style={{
                                width: '100%',
                                padding: '12px',
                                backgroundColor: '#FF8C00',
                                color: '#000000',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                marginBottom: '12px',
                              }}
                            >
                              Continue to Verification
                            </button>

                            <div style={{
                              textAlign: 'center',
                              color: '#999',
                              fontSize: '14px',
                            }}>
                              Already have an account?{' '}
                              <button
                                onClick={() => setAccountMode('login')}
                                style={{
                                  backgroundColor: 'transparent',
                                  border: 'none',
                                  color: '#FF8C00',
                                  cursor: 'pointer',
                                  fontWeight: 'bold',
                                  fontSize: '14px',
                                }}
                              >
                                Login
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            {/* Login Form */}
                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Phone Number
                              </label>
                              <input
                                type="tel"
                                maxLength="10"
                                placeholder="Enter 10-digit number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <button
                              onClick={() => {
                                setAccountType('buyer');
                                handleLogin();
                              }}
                              style={{
                                width: '100%',
                                padding: '12px',
                                backgroundColor: '#FF8C00',
                                color: '#000000',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                marginBottom: '12px',
                              }}
                            >
                              Login
                            </button>

                            <div style={{
                              textAlign: 'center',
                              color: '#999',
                              fontSize: '14px',
                            }}>
                              Don't have an account?{' '}
                              <button
                                onClick={() => setAccountMode('signup')}
                                style={{
                                  backgroundColor: 'transparent',
                                  border: 'none',
                                  color: '#FF8C00',
                                  cursor: 'pointer',
                                  fontWeight: 'bold',
                                  fontSize: '14px',
                                }}
                              >
                                Create one
                              </button>
                            </div>
                          </>
                        )}
                      </>
                    ) : (
                      <div>
                        <h4 style={{
                          color: '#FF8C00',
                          marginBottom: '16px',
                          textAlign: 'center',
                        }}>
                          Verify OTP
                        </h4>
                        <p style={{
                          color: '#999',
                          marginBottom: '16px',
                          textAlign: 'center',
                          fontSize: '14px',
                        }}>
                          Sent to +91 {phone}
                        </p>

                        <div style={{ marginBottom: '16px' }}>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#999',
                            fontSize: '14px',
                          }}>
                            OTP Code
                          </label>
                          <input
                            type="text"
                            maxLength="6"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                            style={{
                              width: '100%',
                              padding: '12px',
                              backgroundColor: '#1a1a1a',
                              border: '1px solid #333333',
                              color: '#ffffff',
                              borderRadius: '6px',
                              fontSize: '14px',
                              boxSizing: 'border-box',
                            }}
                          />
                        </div>

                        <button
                          onClick={handleVerifyOTP}
                          style={{
                            width: '100%',
                            padding: '12px',
                            backgroundColor: '#FF8C00',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginBottom: '12px',
                          }}
                        >
                          Verify OTP
                        </button>

                        <button
                          onClick={() => {
                            setAccountType(null);
                            setPhone('');
                            setOtp('');
                          }}
                          style={{
                            width: '100%',
                            padding: '12px',
                            backgroundColor: 'transparent',
                            color: '#FF8C00',
                            border: '1px solid #FF8C00',
                            borderRadius: '6px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                          }}
                        >
                          Back
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Seller Tab */
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      marginBottom: '24px',
                    }}>
                      <div style={{
                        fontSize: '48px',
                        backgroundColor: '#1a1a1a',
                        width: '80px',
                        height: '80px',
                        borderRadius: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        🏪
                      </div>
                    </div>

                    <h3 style={{
                      color: '#FF8C00',
                      marginBottom: '16px',
                      textAlign: 'center',
                      fontSize: '18px',
                    }}>
                      {accountMode === 'login' ? 'Seller Login' : 'Create Seller Account'}
                    </h3>

                    {accountType === null ? (
                      <>
                        <p style={{
                          color: '#999',
                          textAlign: 'center',
                          marginBottom: '24px',
                          fontSize: '14px',
                        }}>
                          {accountMode === 'login'
                            ? 'Sign in to your seller account'
                            : 'Create a new seller account'}
                        </p>

                        {accountMode === 'signup' ? (
                          <>
                            {/* Seller Signup Form */}
                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Company Name
                              </label>
                              <input
                                type="text"
                                placeholder="Enter company name"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Company Registered Name
                              </label>
                              <input
                                type="text"
                                placeholder="Enter registered name"
                                value={registeredName}
                                onChange={(e) => setRegisteredName(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Email Address
                              </label>
                              <input
                                type="email"
                                placeholder="Enter email address"
                                value={sellerEmail}
                                onChange={(e) => setSellerEmail(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Mobile Number
                              </label>
                              <input
                                type="tel"
                                maxLength="10"
                                placeholder="Enter 10-digit number"
                                value={sellerPhone}
                                onChange={(e) => setSellerPhone(e.target.value.replace(/\D/g, ''))}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Address
                              </label>
                              <textarea
                                placeholder="Enter full address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                  minHeight: '80px',
                                  fontFamily: 'inherit',
                                  resize: 'none',
                                }}
                              />
                            </div>

                            <button
                              onClick={() => {
                                setAccountType('seller');
                                handleSellerSignup();
                              }}
                              style={{
                                width: '100%',
                                padding: '12px',
                                backgroundColor: '#FF8C00',
                                color: '#000000',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                marginBottom: '12px',
                              }}
                            >
                              Verify with OTP
                            </button>

                            <div style={{
                              textAlign: 'center',
                              color: '#999',
                              fontSize: '14px',
                            }}>
                              Already have an account?{' '}
                              <button
                                onClick={() => setAccountMode('login')}
                                style={{
                                  backgroundColor: 'transparent',
                                  border: 'none',
                                  color: '#FF8C00',
                                  cursor: 'pointer',
                                  fontWeight: 'bold',
                                  fontSize: '14px',
                                }}
                              >
                                Login
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            {/* Seller Login Form */}
                            <div style={{ marginBottom: '16px' }}>
                              <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#999',
                                fontSize: '14px',
                              }}>
                                Mobile Number
                              </label>
                              <input
                                type="tel"
                                maxLength="10"
                                placeholder="Enter 10-digit number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                                style={{
                                  width: '100%',
                                  padding: '12px',
                                  backgroundColor: '#1a1a1a',
                                  border: '1px solid #333333',
                                  color: '#ffffff',
                                  borderRadius: '6px',
                                  fontSize: '14px',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </div>

                            <button
                              onClick={() => {
                                setAccountType('seller');
                                handleLogin();
                              }}
                              style={{
                                width: '100%',
                                padding: '12px',
                                backgroundColor: '#FF8C00',
                                color: '#000000',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                marginBottom: '12px',
                              }}
                            >
                              Login
                            </button>

                            <div style={{
                              textAlign: 'center',
                              color: '#999',
                              fontSize: '14px',
                            }}>
                              Don't have an account?{' '}
                              <button
                                onClick={() => setAccountMode('signup')}
                                style={{
                                  backgroundColor: 'transparent',
                                  border: 'none',
                                  color: '#FF8C00',
                                  cursor: 'pointer',
                                  fontWeight: 'bold',
                                  fontSize: '14px',
                                }}
                              >
                                Create one
                              </button>
                            </div>
                          </>
                        )}
                      </>
                    ) : (
                      <div>
                        <h4 style={{
                          color: '#FF8C00',
                          marginBottom: '16px',
                          textAlign: 'center',
                        }}>
                          Verify OTP
                        </h4>
                        <p style={{
                          color: '#999',
                          marginBottom: '16px',
                          textAlign: 'center',
                          fontSize: '14px',
                        }}>
                          Sent to +91 {phone}
                        </p>

                        <div style={{ marginBottom: '16px' }}>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#999',
                            fontSize: '14px',
                          }}>
                            OTP Code
                          </label>
                          <input
                            type="text"
                            maxLength="6"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                            style={{
                              width: '100%',
                              padding: '12px',
                              backgroundColor: '#1a1a1a',
                              border: '1px solid #333333',
                              color: '#ffffff',
                              borderRadius: '6px',
                              fontSize: '14px',
                              boxSizing: 'border-box',
                            }}
                          />
                        </div>

                        <button
                          onClick={handleVerifyOTP}
                          style={{
                            width: '100%',
                            padding: '12px',
                            backgroundColor: '#FF8C00',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginBottom: '12px',
                          }}
                        >
                          Verify OTP
                        </button>

                        <button
                          onClick={() => {
                            setAccountType(null);
                            setPhone('');
                            setOtp('');
                          }}
                          style={{
                            width: '100%',
                            padding: '12px',
                            backgroundColor: 'transparent',
                            color: '#FF8C00',
                            border: '1px solid #FF8C00',
                            borderRadius: '6px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                          }}
                        >
                          Back
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
