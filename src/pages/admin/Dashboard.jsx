import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaUserMd, FaStethoscope, FaTags, FaCalendarCheck, FaClock, FaCheckCircle, FaRupeeSign, FaArrowRight } from 'react-icons/fa'
import { getDoctors, getServices, getCategories, getAppointments } from '../../api/axiosService'
import Loading from '../../components/Loading'

function Dashboard() {
  const [doctors, setDoctors] = useState([])
  const [services, setServices] = useState([])
  const [categories, setCategories] = useState([])
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const doctorsData = await getDoctors()
      const servicesData = await getServices()
      const categoriesData = await getCategories()
      const appointmentsData = await getAppointments()

      setDoctors(doctorsData)
      setServices(servicesData)
      setCategories(categoriesData)
      setAppointments(appointmentsData)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === 'Pending'
  )

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === 'Completed'
  )

  const totalRevenue = completedAppointments.reduce(
    (total, appointment) => total + Number(appointment.consultationFee || 0),
    0
  )

  const recentAppointments = [...appointments]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const statistics = [
    {
      title: 'Total Doctors',
      value: doctors.length,
      icon: <FaUserMd />
    },
    {
      title: 'Total Services',
      value: services.length,
      icon: <FaStethoscope />
    },
    {
      title: 'Categories',
      value: categories.length,
      icon: <FaTags />
    },
    {
      title: 'Appointments',
      value: appointments.length,
      icon: <FaCalendarCheck />
    },
    {
      title: 'Pending',
      value: pendingAppointments.length,
      icon: <FaClock />
    },
    {
      title: 'Completed',
      value: completedAppointments.length,
      icon: <FaCheckCircle />
    },
    {
      title: 'Revenue',
      value: `₹${totalRevenue}`,
      icon: <FaRupeeSign />
    }
  ]

  if (loading) {
    return <Loading />
  }

  return (
    <div className="admin-dashboard">
      <section className="page-section">
        <div className="container">
          <div className="admin-header">
            <div>
              <span className="petcare-badge">PetCare Admin</span>
              <h1>Good morning, Admin</h1>
              <p>Here's what's happening across your pet-care clinic today.</p>
            </div>

            <Link to="/admin/appointments" className="petcare-btn">
              Manage Appointments <FaArrowRight />
            </Link>
          </div>

          <div className="row g-4 admin-stat-grid">
            {statistics.map((item) => (
              <div className="col-xl-3 col-md-4 col-sm-6" key={item.title}>
                <div className="admin-stat-card">
                  <div className="admin-stat-icon">
                    {item.icon}
                  </div>
                  <div>
                    <span>{item.title}</span>
                    <strong>{item.value}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4 mt-2">
            <div className="col-lg-8">
              <div className="admin-card">
                <div className="admin-card-header">
                  <div>
                    <span className="petcare-badge">Recent Activity</span>
                    <h2>Recent Appointments</h2>
                  </div>

                  <Link to="/admin/appointments">View All</Link>
                </div>

                {recentAppointments.length === 0 ? (
                  <p>No appointments available.</p>
                ) : (
                  <div className="recent-appointments">
                    {recentAppointments.map((appointment) => (
                      <div className="recent-appointment" key={appointment.id}>
                        <div className="recent-appointment-icon">
                          <FaCalendarCheck />
                        </div>

                        <div className="recent-appointment-info">
                          <h4>{appointment.petName}</h4>
                          <p>{appointment.serviceName} · Dr. {appointment.doctorName}</p>
                        </div>

                        <div className="recent-appointment-status">
                          <span className={`status-badge ${
                            appointment.status === 'Pending'
                              ? 'status-pending'
                              : appointment.status === 'Confirmed'
                                ? 'status-confirmed'
                                : appointment.status === 'Completed'
                                  ? 'status-completed'
                                  : appointment.status === 'Cancelled'
                                    ? 'status-cancelled'
                                    : 'status-consultation'
                          }`}>
                            {appointment.status}
                          </span>
                          <small>{appointment.date}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="admin-card quick-actions">
                <div className="admin-card-header">
                  <div>
                    <span className="petcare-badge">Quick Access</span>
                    <h2>Manage PetCare</h2>
                  </div>
                </div>

                <Link to="/admin/doctors">
                  <span><FaUserMd /> Doctors</span>
                  <FaArrowRight />
                </Link>

                <Link to="/admin/services">
                  <span><FaStethoscope /> Services</span>
                  <FaArrowRight />
                </Link>

                <Link to="/admin/categories">
                  <span><FaTags /> Categories</span>
                  <FaArrowRight />
                </Link>

                <Link to="/admin/appointments">
                  <span><FaCalendarCheck /> Appointments</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard