import { Link } from 'react-router-dom'
import { FaClock, FaStar, FaHeart } from 'react-icons/fa'

function ServiceCard({ service }) {

  return (
    <div className="service-card">
      <div className="service-card-image">
        <img src={service.image} alt={service.name} />
        <button className="service-favorite">
          <FaHeart />
        </button>
      </div>

      <div className="service-card-content">
        <span className="service-category">{service.category}</span>
        <h3>{service.name}</h3>
        <p>{service.description}</p>

        <div className="service-card-info">
          <span><FaClock /> {service.duration}</span>
          <span><FaStar /> {service.rating}</span>
        </div>

        <div className="service-card-bottom">
          <div>
            <small>Starting from</small>
            <strong>₹{service.price}</strong>
          </div>
          <Link to={`/services/${service.id}`} className="petcare-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ServiceCard
