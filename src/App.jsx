import { useState } from 'react';
import './App.css';
import flearnaxylogo from './assets/flearnaxylogo.jpeg';
import flearnaxysignup from './assets/flearnaxysignup.jpeg';
import flearnaxy from './assets/flearnaxy.jpeg';

function App() {
  const [formData, setFormData] = useState({
    userNAme:'',
    flockName: '',
    castName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="flearnaxy-container">
      {/* Header avec logo et barre de recherche */}
      <header className="flearnaxy-header">
        <div className="logo-container">
          <img 
            src={flearnaxylogo}
            alt="flearnaxy Logo" 
            className="logo"
          />
        </div>
        <div className="flearnaxy-contain">
          <img src={flearnaxy} alt="" class="flearimg"/>
        </div>
        <div className="search-bar">
          <input type="text" placeholder="Search flearnaxy" />
          {/* <button className="search-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
            </svg>
          </button> */}
        </div>
        <div className="signin1">
          <fieldset>
            <p>signin</p>
          </fieldset>
        </div>
        <div className="signup1">
          <fieldset>
            <p>signup</p>
          </fieldset>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="signup-content">
      <img src={flearnaxysignup} alt="" className='flearsignup'/>        

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-section">
              <input
                type="text"
                name="userName"
                placeholder="User Name"
                value={formData.userName}
                onChange={handleChange}
              />
            <div className="name-fields">
              <input
                type="text"
                name="flockName"
                placeholder="First Name"
                value={formData.flockName}
                onChange={handleChange}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.castName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-section">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-section">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-section">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div className="form-section">
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Phone Number (e.g. +287 192, 456, 780)"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
          </div>

          {/* <div className="divider">Divider</div> */}

          <button type="submit" className="signup-button">
            Sign Up
          </button>
          
          {/* <div className="captcha-text">or continue with</div> */}
        </form>

        <div className="social-login">
          {/* <p className="social-text">Or sign up with</p> */} 
          <div className="social-text">or continue with</div>
          <div className="social-buttons">
            <button className="social-button apple">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" 
                alt="Apple Logo"
                className="social-icon"
              />
              Apple
            </button>
            <button className="social-button google">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" 
                alt="Google Logo"
                className="social-icon"
              />
              Google
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;