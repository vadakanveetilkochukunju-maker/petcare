import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaCalendarCheck, FaPaw, FaUserMd, FaStethoscope, FaClock, FaCreditCard } from 'react-icons/fa'
import { getAppointment } from '../api/axiosService'
import Loading from '../components/Loading'

function AppointmentDetails() {
  const { id } = useParams()
  const [appointment, setAppointment] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointment()
  }, [id])

  const fetchAppointment = async () => {
    try {
      const data = await getAppointment(id)
      setAppointment(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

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

  if (!appointment) {
    return (
      <div className="container page-section">
        <h2>Appointment not found</h2>
        <Link to="/appointments" className="petcare-btn">Back to Appointments</Link>
      </div>
    )
  }

  return (
    <div className="appointment-details-page">
      <section className="page-section">
        <div className="container">
          <Link to="/appointments" className="details-back">
            <FaArrowLeft /> Back to Appointments
          </Link>

          <div className="appointment-details-header">
            <div>
              <span className="petcare-badge"><FaCalendarCheck /> Appointment Record</span>
              <h1>Appointment Details</h1>
              <p>Appointment ID: #{appointment.id}</p>
            </div>

            <span className={`status-badge ${getStatusClass(appointment.status)}`}>
              {appointment.status}
            </span>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="appointment-record-card">
                <h2>Visit Information</h2>

                <div className="record-grid">
                  <div className="record-item">
                    <FaPaw />
                    <div>
                      <small>Pet</small>
                      <strong>{appointment.petName}</strong>
                    </div>
                  </div>

                  <div className="record-item">
                    <FaUserMd />
                    <div>
                      <small>Veterinarian</small>
                      <strong>Dr. {appointment.doctorName}</strong>
                    </div>
                  </div>

                  <div className="record-item">
                    <FaStethoscope />
                    <div>
                      <small>Service</small>
                      <strong>{appointment.serviceName}</strong>
                    </div>
                  </div>

                  <div className="record-item">
                    <FaCalendarCheck />
                    <div>
                      <small>Date</small>
                      <strong>{appointment.date}</strong>
                    </div>
                  </div>

                  <div className="record-item">
                    <FaClock />
                    <div>
                      <small>Time</small>
                      <strong>{appointment.time}</strong>
                    </div>
                  </div>

                  <div className="record-item">
                    <FaCreditCard />
                    <div>
                      <small>Payment Status</small>
                      <strong>{appointment.paymentStatus}</strong>
                    </div>
                  </div>
                </div>

                <div className="appointment-reason">
                  <small>Reason for Visit</small>
                  <p>{appointment.reason}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="appointment-payment-card">
                <span className="petcare-badge">Payment Summary</span>
                <h2>Visit Summary</h2>

                <div className="payment-detail">
                  <span>Service</span>
                  <strong>{appointment.serviceName}</strong>
                </div>

                <div className="payment-detail">
                  <span>Consultation Fee</span>
                  <strong>₹{appointment.consultationFee}</strong>
                </div>

                <div className="payment-detail">
                  <span>Payment Status</span>
                  <strong>{appointment.paymentStatus}</strong>
                </div>

                <div className="payment-total">
                  <span>Total</span>
                  <strong>₹{appointment.consultationFee}</strong>
                </div>

                <Link to="/appointments/book" className="petcare-btn">
                  <FaCalendarCheck /> Book Another Appointment
                </Link>
              </div>

              <div className="appointment-created">
                <small>Created On</small>
                <p>{new Date(appointment.createdAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AppointmentDetails