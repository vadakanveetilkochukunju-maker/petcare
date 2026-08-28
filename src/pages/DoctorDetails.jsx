import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaStar, FaHeart, FaArrowLeft, FaCalendarCheck, FaBriefcaseMedical, FaGraduationCap, FaClock } from 'react-icons/fa'
import Loading from '../components/Loading'
import { getDoctor } from '../api/axiosService'

function DoctorDetails() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDoctor()
  }, [id])

  const fetchDoctor = async () => {
    try {
      const data = await getDoctor(id)
      setDoctor(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (!doctor) {
    return (
      <div className="container page-section">
        <h2>Doctor not found</h2>
        <Link to="/doctors" className="petcare-btn">Back to Doctors</Link>
      </div>
    )
  }

  return (
    <div className="doctor-details-page">
      <section className="page-section">
        <div className="container">
          <Link to="/doctors" className="details-back">
            <FaArrowLeft /> Back to Doctors
          </Link>

          <div className="doctor-details">
            <div className="row g-5 align-items-center">
              <div className="col-lg-5">
                <div className="doctor-details-image">
                  <img src={doctor.image} alt={doctor.name} />
                </div>
              </div>

              <div className="col-lg-7">
                <span className="petcare-badge">{doctor.specialization}</span>
                <h1>{doctor.name}</h1>
                <p className="doctor-details-qualification">{doctor.qualification}</p>
                <p className="doctor-details-description">{doctor.description}</p>

                <div className="doctor-details-info">
                  <div>
                    <FaStar />
                    <span><strong>{doctor.rating}</strong> ({doctor.reviewCount} reviews)</span>
                  </div>
                  <div>
                    <FaBriefcaseMedical />
                    <span><strong>{doctor.experience}</strong> years experience</span>
                  </div>
                  <div>
                    <FaGraduationCap />
                    <span>{doctor.qualification}</span>
                  </div>
                  <div>
                    <FaClock />
                    <span>Available: {doctor.availableDays.join(', ')}</span>
                  </div>
                </div>

                <div className="doctor-details-price">
                  <small>Consultation Fee</small>
                  <strong>₹{doctor.consultationFee}</strong>
                </div>

                <div className="doctor-details-actions">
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

export default DoctorDetails