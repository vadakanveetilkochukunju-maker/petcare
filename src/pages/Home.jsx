import { Link } from 'react-router-dom'
import { FaPaw, FaUserMd, FaHeart, FaStethoscope, FaArrowRight, FaCalendarCheck } from 'react-icons/fa'

function Home() {

  return (
    <div>
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="petcare-badge"><FaPaw /> Care that feels like home</span>
              <h1>Your pet deserves the very best care</h1>
              <p>Trusted veterinary care, experienced doctors and simple appointment booking for every pet you love.</p>
              <div className="home-hero-buttons">
                <Link to="/appointments/book" className="petcare-btn">
                  <FaCalendarCheck /> Book an Appointment
                </Link>
                <Link to="/services" className="petcare-btn-outline">
                  Explore Services <FaArrowRight />
                </Link>
              </div>
              <div className="home-hero-info">
                <div>
                  <strong>10+</strong>
                  <span>Expert Doctors</span>
                </div>
                <div>
                  <strong>20+</strong>
                  <span>Pet Care Services</span>
                </div>
                <div>
                  <strong>4.9</strong>
                  <span>Average Rating</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="home-hero-image">
                <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80" alt="Happy dog" />
                <div className="hero-floating-card">
                  <FaHeart />
                  <div>
                    <strong>Loved by pet parents</strong>
                    <span>Trusted care for every paw</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-benefits page-section">
        <div className="container">
          <div className="section-title text-center mx-auto">
            <span className="petcare-badge">Why PetCare</span>
            <h2>Thoughtful care for every stage of their life</h2>
            <p>From everyday checkups to specialized treatment, our team is here to keep your pets healthy, comfortable and happy.</p>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon"><FaUserMd /></div>
                <h4>Experienced Vets</h4>
                <p>Meet qualified veterinary professionals who understand what your pet needs.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon"><FaHeart /></div>
                <h4>Gentle Care</h4>
                <p>We create a calm and caring experience designed around your pet's comfort.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon"><FaStethoscope /></div>
                <h4>Modern Treatment</h4>
                <p>Access dependable veterinary services for routine care and specialized needs.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon"><FaCalendarCheck /></div>
                <h4>Easy Booking</h4>
                <p>Choose your pet, doctor and service and book an appointment in just a few steps.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-care-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <div className="home-care-image">
                <img src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80" alt="Veterinarian caring for a pet" />
              </div>
            </div>

            <div className="col-lg-7">
              <span className="petcare-badge">A healthier life starts here</span>
              <h2>More than a clinic, a caring place for your pets</h2>
              <p>PetCare brings veterinary services, trusted doctors and your pet's health information together in one simple platform.</p>

              <div className="care-points">
                <div>
                  <FaPaw />
                  <span>Personalized care for every pet</span>
                </div>
                <div>
                  <FaPaw />
                  <span>Easy access to veterinary specialists</span>
                </div>
                <div>
                  <FaPaw />
                  <span>Simple digital appointment management</span>
                </div>
              </div>

              <Link to="/doctors" className="petcare-btn">
                Meet Our Doctors <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-care-tips page-section">
        <div className="container">
          <div className="section-title">
            <span className="petcare-badge">Pet Care Journal</span>
            <h2>Small habits that make a big difference</h2>
            <p>Simple reminders to help you give your pets the healthy and happy life they deserve.</p>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="care-tip-card">
                <div className="care-tip-number">01</div>
                <h4>Keep vaccinations updated</h4>
                <p>Regular vaccinations help protect your pet from common illnesses and support long-term health.</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="care-tip-card">
                <div className="care-tip-number">02</div>
                <h4>Choose balanced nutrition</h4>
                <p>A healthy diet based on age, breed and lifestyle helps your pet stay active and strong.</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="care-tip-card">
                <div className="care-tip-number">03</div>
                <h4>Don't skip routine checkups</h4>
                <p>Regular health checks can help identify potential problems before they become serious.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <div className="home-cta-content">
            <div>
              <span className="petcare-badge">Your pet is in good hands</span>
              <h2>Ready to give your pet better care?</h2>
              <p>Book a consultation with one of our trusted veterinary professionals today.</p>
            </div>
            <Link to="/appointments/book" className="petcare-btn">
              Book Appointment <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

