import { Link } from 'react-router-dom'
import { FaPaw, FaInstagram, FaFacebookF, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

function Footer() {

  return (
    <footer className="petcare-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="footer-logo">
              <FaPaw />
              <span>PetCare</span>
            </Link>
            <p className="footer-description">
              Compassionate veterinary care for every wag, purr and little paw. We are here to help your pets live healthier and happier lives.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Explore</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/doctors">Doctors</Link></li>
              <li><Link to="/pets">My Pets</Link></li>
              <li><Link to="/favorites">Favorites</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Services</h5>
            <ul className="footer-links">
              <li><Link to="/services">General Care</Link></li>
              <li><Link to="/services">Vaccination</Link></li>
              <li><Link to="/services">Grooming</Link></li>
              <li><Link to="/services">Dental Care</Link></li>
              <li><Link to="/services">Emergency Care</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5>Get in touch</h5>
            <div className="footer-contact">
              <div>
                <FaMapMarkerAlt />
                <span>24 Green Avenue, Kochi, Kerala</span>
              </div>
              <div>
                <FaPhone />
                <span>+91 98765 43210</span>
              </div>
              <div>
                <FaEnvelope />
                <span>hello@petcare.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 PetCare. All rights reserved.</p>
          <Link to="/appointments/book">Book an Appointment</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer

