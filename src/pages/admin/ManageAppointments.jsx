import { useEffect, useState } from 'react'
import { FaCalendarCheck, FaEdit, FaEye } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { getAppointments, updateAppointment } from '../../api/axiosService'
import Loading from '../../components/Loading'

function ManageAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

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

  const updateStatus = async (id, status) => {
    try {
      const appointment = appointments.find((item) => item.id === id)

      await updateAppointment(id, {
        ...appointment,
        status
      })

      await fetchAppointments()
    } catch (error) {
      console.log(error)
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

  return (
    <div className="admin-manage-page">
      <section className="page-section">
        <div className="container">
          <div className="admin-header">
            <div>
              <span className="petcare-badge"><FaCalendarCheck /> Appointment Management</span>
              <h1>Manage Appointments</h1>
              <p>Review appointments and keep track of their current status.</p>
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <span className="petcare-badge">All Bookings</span>
                <h2>Appointments</h2>
              </div>

              <span>{appointments.length} appointments</span>
            </div>

            <div className="appointment-admin-list">
              {appointments.map((appointment) => (
                <div className="appointment-admin-row" key={appointment.id}>
                  <div className="appointment-admin-date">
                    <FaCalendarCheck />
                    <strong>{appointment.date}</strong>
                    <span>{appointment.time}</span>
                  </div>

                  <div className="appointment-admin-info">
                    <h3>{appointment.petName}</h3>
                    <p>{appointment.serviceName}</p>

                    <div>
                      <span>Dr. {appointment.doctorName}</span>
                      <span>₹{appointment.consultationFee}</span>
                    </div>
                  </div>

                  <div className="appointment-admin-status">
                    <span className={`status-badge ${getStatusClass(appointment.status)}`}>
                      {appointment.status}
                    </span>

                    <select
                      className="form-select"
                      value={appointment.status}
                      onChange={(e) => updateStatus(appointment.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="In Consultation">In Consultation</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div className="admin-row-actions">
                    <Link to={`/appointments/${appointment.id}`}>
                      <FaEye /> View
                    </Link>
                  </div>
                </div>
              ))}

              {appointments.length === 0 && (
                <p>No appointments available.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ManageAppointments