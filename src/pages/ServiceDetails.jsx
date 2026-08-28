import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaClock, FaStar, FaHeart, FaArrowLeft, FaCalendarCheck } from 'react-icons/fa'
import { getServiceById } from '../api/axiosService'
import Loading from '../components/Loading'

function ServiceDetails() {
  const { id } = useParams()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchService()
  }, [id])

  const fetchService = async () => {
    try {
      const data = await getServiceById(id)
      setService(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (!service) {
    return (
      <div className="container page-section">
        <h2>Service not found</h2>
        <Link to="/services" className="petcare-btn">Back to Services</Link>
      </div>
    )
  }

  return (
    <div className="service-details-page">
      <section className="page-section">
        <div className="container">
          <Link to="/services" className="details-back">
            <FaArrowLeft /> Back to Services
          </Link>

          <div className="service-details">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <div className="service-details-image">
                  <img src={service.image} alt={service.name} />
                </div>
              </div>

              <div className="col-lg-6">
                <span className="petcare-badge">{service.category}</span>
                <h1>{service.name}</h1>
                <p className="service-details-description">{service.description}</p>

                <div className="service-details-info">
                  <div>
                    <FaStar />
                    <span><strong>{service.rating}</strong> Rating</span>
                  </div>
                  <div>
                    <FaClock />
                    <span><strong>{service.duration}</strong> Duration</span>
                  </div>
                </div>

                <div className="service-details-price">
                  <small>Consultation Fee</small>
                  <strong>₹{service.price}</strong>
                </div>

                <div className="service-details-actions">
                  <button className="petcare-btn-outline">
                    <FaHeart /> Add to Favorites
                  </button>
                  <Link to="/appointments/book" className="petcare-btn">
                    <FaCalendarCheck /> Book Appointment
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetails
