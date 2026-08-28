import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaPaw, FaCalendarCheck, FaSyringe, FaWeight, FaVenusMars } from 'react-icons/fa'
import { getPet, getAppointments } from '../api/axiosService'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

function PetHealthProfile() {
  const { id } = useParams()
  const [pet, setPet] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [id])

  const fetchData = async () => {
    try {
      const petData = await getPet(id)
      const appointmentData = await getAppointments()
      setPet(petData)
      setAppointments(appointmentData.filter((appointment) => String(appointment.petId) === String(id)))
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (!pet) {
    return (
      <div className="container page-section">
        <h2>Pet not found</h2>
        <Link to="/pets" className="petcare-btn">Back to My Pets</Link>
      </div>
    )
  }

  const upcomingAppointments = appointments.filter(
    (appointment) => appointment.status === 'Pending' || appointment.status === 'Confirmed' || appointment.status === 'In Consultation'
  )

  const previousAppointments = appointments.filter(
    (appointment) => appointment.status === 'Completed' || appointment.status === 'Cancelled'
  )

  return (
    <div className="pet-health-page">
      <section className="page-section">
        <div className="container">
          <Link to="/pets" className="details-back">
            <FaArrowLeft /> Back to My Pets
          </Link>

          <div className="pet-profile-header">
            <div className="pet-profile-image">
              <img src={pet.image} alt={pet.name} />
            </div>

            <div className="pet-profile-main">
              <span className="petcare-badge"><FaPaw /> Pet Health Profile</span>
              <h1>{pet.name}</h1>
              <p>{pet.breed} · {pet.type}</p>

              <div className="pet-profile-actions">
                <Link to="/appointments/book" className="petcare-btn">
                  <FaCalendarCheck /> Book Appointment
                </Link>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-2">
            <div className="col-lg-4">
              <div className="health-info-card">
                <h3>Basic Information</h3>

                <div className="health-info-item">
                  <FaPaw />
                  <div>
                    <small>Pet Type</small>
                    <strong>{pet.type}</strong>
                  </div>
                </div>

                <div className="health-info-item">
                  <FaVenusMars />
                  <div>
                    <small>Gender</small>
                    <strong>{pet.gender}</strong>
                  </div>
                </div>

                <div className="health-info-item">
                  <FaWeight />
                  <div>
                    <small>Weight</small>
                    <strong>{pet.weight}</strong>
                  </div>
                </div>

                <div className="health-info-item">
                  <FaPaw />
                  <div>
                    <small>Age</small>
                    <strong>{pet.age} years</strong>
                  </div>
                </div>

                <div className="health-info-item">
                  <FaPaw />
                  <div>
                    <small>Owner</small>
                    <strong>{pet.ownerName}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="health-info-card">
                <div className="health-card-heading">
                  <div>
                    <span className="petcare-badge"><FaSyringe /> Health Information</span>
                    <h3>Vaccination & Care</h3>
                  </div>
                </div>

                <div className="health-summary">
                  <div>
                    <strong>Regular Checkups</strong>
                    <span>Keep routine veterinary visits up to date</span>
                  </div>

                  <div>
                    <strong>Vaccination</strong>
                    <span>Ask your veterinarian about the next due vaccine</span>
                  </div>

                  <div>
                    <strong>Nutrition</strong>
                    <span>Maintain a balanced diet based on your pet's needs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="health-appointments">
            <div className="section-title">
              <span className="petcare-badge"><FaCalendarCheck /> Appointment History</span>
              <h2>{pet.name}'s appointments</h2>
            </div>

            <h3>Upcoming Appointment</h3>

            {upcomingAppointments.length === 0 ? (
              <EmptyState title="No upcoming appointments" message="Book an appointment when your pet needs care." />
            ) : (
              <div className="row g-4">
                {upcomingAppointments.map((appointment) => (
                  <div className="col-lg-6" key={appointment.id}>
                    <div className="health-appointment-card">
                      <span className="status-badge status-confirmed">{appointment.status}</span>
                      <h4>{appointment.serviceName}</h4>
                      <p>Dr. {appointment.doctorName}</p>
                      <div>
                        <strong>{appointment.date}</strong>
                        <span>{appointment.time}</span>
                      </div>
                      <Link to={`/appointments/${appointment.id}`} className="petcare-btn-outline">
                        View Appointment
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h3 className="previous-title">Previous Appointments</h3>

            {previousAppointments.length === 0 ? (
              <EmptyState title="No previous appointments" message="Completed appointments will appear here." />
            ) : (
              <div className="row g-4">
                {previousAppointments.map((appointment) => (
                  <div className="col-lg-6" key={appointment.id}>
                    <div className="health-appointment-card">
                      <span className={`status-badge ${appointment.status === 'Completed' ? 'status-completed' : 'status-cancelled'}`}>
                        {appointment.status}
                      </span>
                      <h4>{appointment.serviceName}</h4>
                      <p>Dr. {appointment.doctorName}</p>
                      <div>
                        <strong>{appointment.date}</strong>
                        <span>{appointment.time}</span>
                      </div>
                      <Link to={`/appointments/${appointment.id}`} className="petcare-btn-outline">
                        View Appointment
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PetHealthProfile