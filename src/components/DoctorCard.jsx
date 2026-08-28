import { Link } from 'react-router-dom'
import { FaStar, FaHeart, FaBriefcaseMedical } from 'react-icons/fa'

function DoctorCard({ doctor }) {

  return (
    <div className="doctor-card">
      <div className="doctor-card-image">
        <img src={doctor.image} alt={doctor.name} />
        <button className="doctor-favorite">
          <FaHeart />
        </button>
      </div>

      <div className="doctor-card-content">
        <span className="doctor-specialization">{doctor.specialization}</span>
        <h3>{doctor.name}</h3>
        <p>{doctor.qualification}</p>

        <div className="doctor-card-info">
          <span><FaStar /> {doctor.rating} ({doctor.reviewCount})</span>
          <span><FaBriefcaseMedical /> {doctor.experience} years</span>
        </div>

        <div className="doctor-card-bottom">
          <div>
            <small>Consultation</small>
            <strong>₹{doctor.consultationFee}</strong>
          </div>
          <Link to={`/doctors/${doctor.id}`} className="petcare-btn">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DoctorCard