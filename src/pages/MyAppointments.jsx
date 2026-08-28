import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaCalendarCheck, FaClock, FaPaw } from 'react-icons/fa'
import { getAppointments } from '../api/axiosService'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('upcoming')

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      const data = await getAppointments()
      setAppointments(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      appointment.status === 'Pending' ||
      appointment.status === 'Confirmed' ||
      appointment.status === 'In Consultation'
  )

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === 'Completed'
  )

  const cancelledAppointments = appointments.filter(
    (appointment) => appointment.status === 'Cancelled'
  )

  const getAppointmentsByTab = () => {
    if (activeTab === 'upcoming') {
      return upcomingAppointments
    }

    if (activeTab === 'completed') {
      return completedAppointments
    }

    return cancelledAppointments
  }

  const currentAppointments = getAppointmentsByTab()

  const getStatusClass = (status) => {
    if (status === 'Pending') {
      return 'status-pending'
    }

    if (status === 'Confirmed') {
      return 'status-confirmed'
    }

    if (status === 'In Consultation') {
      return 'status-consultation'
    }

    if (status === 'Completed') {
      return 'status-completed'
    }

    return 'status-cancelled'
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className="appointments-page">
      <section className="page-section">
        <div className="container">
          <div className="appointments-header">
            <div>
              <span className="petcare-badge"><FaCalendarCheck /> My Appointments</span>
              <h1>Keep track of every visit</h1>
              <p>View your upcoming visits, previous appointments and cancelled bookings in one place.</p>
            </div>

            <Link to="/appointments/book" className="petcare-btn">
              <FaCalendarCheck /> Book Appointment
            </Link>
          </div>

          <div className="appointment-tabs">
            <button
              className={activeTab === 'upcoming' ? 'active' : ''}
              onClick={() => setActiveTab('upcoming')}
            >
              Upcoming <span>{upcomingAppointments.length}</span>
            </button>

            <button
              className={activeTab === 'completed' ? 'active' : ''}
              onClick={() => setActiveTab('completed')}
            >
              Completed <span>{completedAppointments.length}</span>
            </button>

            <button
              className={activeTab === 'cancelled' ? 'active' : ''}
              onClick={() => setActiveTab('cancelled')}
            >
              Cancelled <span>{cancelledAppointments.length}</span>
            </button>
          </div>

          {currentAppointments.length === 0 ? (
            <EmptyState
              title={`No ${activeTab} appointments`}
              message={
                activeTab === 'upcoming'
                  ? 'You do not have any upcoming appointments. Book a visit for your pet.'
                  : `Your ${activeTab} appointments will appear here.`
              }
            />
          ) : (
            <div className="appointments-list">
              {currentAppointments.map((appointment) => (
                <div className="appointment-card" key={appointment.id}>
                  <div className="appointment-card-main">
                    <div className="appointment-date">
                      <span>{appointment.date}</span>
                      <strong>{appointment.time}</strong>
                    </div>

                    <div className="appointment-card-info">
                      <div className="appointment-card-title">
                        <span className={`status-badge ${getStatusClass(appointment.status)}`}>
                          {appointment.status}
                        </span>
                        <h3>{appointment.serviceName}</h3>
                      </div>

                      <div className="appointment-meta">
                        <span><FaPaw /> {appointment.petName}</span>
                        <span><FaCalendarCheck /> Dr. {appointment.doctorName}</span>
                        <span><FaClock /> ₹{appointment.consultationFee}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/appointments/${appointment.id}`}
                    className="petcare-btn-outline"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default MyAppointments