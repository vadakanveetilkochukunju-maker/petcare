import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { FaCalendarCheck, FaPaw, FaUserMd, FaStethoscope, FaArrowRight } from 'react-icons/fa'
import { getPets, getDoctors, getServices, getAppointments, addAppointment } from '../api/axiosService'

function BookAppointment() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [pets, setPets] = useState([])
  const [doctors, setDoctors] = useState([])
  const [services, setServices] = useState([])
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    petId: '',
    doctorId: '',
    serviceId: '',
    date: '',
    time: '',
    reason: '',
    paymentOption: 'Pay at Clinic'
  })

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    const serviceId = searchParams.get('serviceId')
    const doctorId = searchParams.get('doctorId')

    if (serviceId || doctorId) {
      setFormData((previous) => ({
        ...previous,
        serviceId: serviceId || previous.serviceId,
        doctorId: doctorId || previous.doctorId
      }))
    }
  }, [searchParams])

  const fetchData = async () => {
    try {
      const petsData = await getPets()
      const doctorsData = await getDoctors()
      const servicesData = await getServices()
      const appointmentsData = await getAppointments()

      setPets(petsData)
      setDoctors(doctorsData)
      setServices(servicesData)
      setAppointments(appointmentsData)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const selectedPet = pets.find((pet) => String(pet.id) === String(formData.petId))
  const selectedDoctor = doctors.find((doctor) => String(doctor.id) === String(formData.doctorId))
  const selectedService = services.find((service) => String(service.id) === String(formData.serviceId))

  const consultationFee = selectedService ? Number(selectedService.price) : 0

  const isSlotBooked = appointments.some(
    (appointment) =>
      appointment.date === formData.date &&
      appointment.time === formData.time &&
      appointment.doctorId === formData.doctorId &&
      appointment.status !== 'Cancelled'
  )

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSlotBooked) {
      alert('This time slot is already booked. Please choose another time.')
      return
    }

    setSubmitting(true)

    const appointmentData = {
      id: Date.now().toString(),
      petId: selectedPet.id,
      petName: selectedPet.name,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      status: 'Pending',
      paymentStatus: formData.paymentOption === 'Pay Now' ? 'Paid' : 'Pending',
      paymentOption: formData.paymentOption,
      consultationFee: consultationFee,
      createdAt: new Date().toISOString()
    }

    try {
      const data = await addAppointment(appointmentData)
      navigate(`/appointments/${data.id}`)
    } catch (error) {
      console.log(error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="page-section">
        <div className="container">
          <p>Loading appointment form...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="book-appointment-page">
      <section className="page-section">
        <div className="container">
          <div className="section-title">
            <span className="petcare-badge"><FaCalendarCheck /> Appointment</span>
            <h1>Give your pet the care they deserve</h1>
            <p>Choose a pet, veterinarian and service to schedule your visit.</p>
          </div>

          <div className="row g-5">
            <div className="col-lg-7">
              <div className="appointment-form-card">
                <div className="appointment-form-heading">
                  <h2>Book an Appointment</h2>
                  <p>Tell us a little about the care your pet needs.</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label><FaPaw /> Select Pet</label>
                      <select
                        name="petId"
                        className="form-select petcare-form-control"
                        value={formData.petId}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose your pet</option>
                        {pets.map((pet) => (
                          <option key={pet.id} value={pet.id}>{pet.name} - {pet.breed}</option>
                        ))}
                      </select>

                      {pets.length === 0 && (
                        <small>
                          Add a pet first from <Link to="/pets">My Pets</Link>.
                        </small>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label><FaUserMd /> Select Doctor</label>
                      <select
                        name="doctorId"
                        className="form-select petcare-form-control"
                        value={formData.doctorId}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose a veterinarian</option>
                        {doctors.map((doctor) => (
                          <option key={doctor.id} value={doctor.id}>
                            {doctor.name} - {doctor.specialization}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12">
                      <label><FaStethoscope /> Select Service</label>
                      <select
                        name="serviceId"
                        className="form-select petcare-form-control"
                        value={formData.serviceId}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose a service</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} - ₹{service.price}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label>Date</label>
                      <input
                        type="date"
                        name="date"
                        className="form-control petcare-form-control"
                        value={formData.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Time</label>
                      <select
                        name="time"
                        className="form-select petcare-form-control"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose a time</option>
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="05:00 PM">05:00 PM</option>
                      </select>
                    </div>

                    {isSlotBooked && (
                      <div className="col-12">
                        <div className="appointment-warning">
                          This time slot is already booked with this doctor. Please select another time.
                        </div>
                      </div>
                    )}

                    <div className="col-12">
                      <label>Reason for Visit</label>
                      <textarea
                        name="reason"
                        className="form-control petcare-form-control"
                        rows="4"
                        placeholder="Tell us briefly why your pet needs an appointment..."
                        value={formData.reason}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <label>Payment Option</label>

                      <div className="payment-options">
                        <label>
                          <input
                            type="radio"
                            name="paymentOption"
                            value="Pay at Clinic"
                            checked={formData.paymentOption === 'Pay at Clinic'}
                            onChange={handleChange}
                          />
                          <span>Pay at Clinic</span>
                        </label>

                        <label>
                          <input
                            type="radio"
                            name="paymentOption"
                            value="Pay Now"
                            checked={formData.paymentOption === 'Pay Now'}
                            onChange={handleChange}
                          />
                          <span>Pay Now</span>
                        </label>
                      </div>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="petcare-btn appointment-submit"
                        disabled={submitting || isSlotBooked || pets.length === 0}
                      >
                        {submitting ? 'Booking...' : 'Confirm Appointment'}
                        {!submitting && <FaArrowRight />}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="appointment-summary">
                <span className="petcare-badge">Appointment Summary</span>
                <h2>Your visit at a glance</h2>

                <div className="summary-item">
                  <small>Pet</small>
                  <strong>{selectedPet ? selectedPet.name : 'Not selected'}</strong>
                  {selectedPet && <span>{selectedPet.breed}</span>}
                </div>

                <div className="summary-item">
                  <small>Veterinarian</small>
                  <strong>{selectedDoctor ? selectedDoctor.name : 'Not selected'}</strong>
                  {selectedDoctor && <span>{selectedDoctor.specialization}</span>}
                </div>

                <div className="summary-item">
                  <small>Service</small>
                  <strong>{selectedService ? selectedService.name : 'Not selected'}</strong>
                  {selectedService && <span>{selectedService.duration}</span>}
                </div>

                <div className="summary-item">
                  <small>Date & Time</small>
                  <strong>{formData.date || 'Choose a date'}</strong>
                  <span>{formData.time || 'Choose a time'}</span>
                </div>

                <div className="summary-total">
                  <span>Consultation Fee</span>
                  <strong>₹{consultationFee}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BookAppointment