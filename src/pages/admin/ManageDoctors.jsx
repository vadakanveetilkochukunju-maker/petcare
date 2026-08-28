import { useEffect, useState } from 'react'
import { FaEdit, FaPlus, FaStar, FaTrash, FaUserMd } from 'react-icons/fa'
import { addDoctor, deleteDoctor, getDoctors, updateDoctor } from '../../api/axiosService'

function ManageDoctors() {
  const [doctors, setDoctors] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    experience: '',
    qualification: '',
    rating: '',
    reviewCount: '',
    description: '',
    image: '',
    availableDays: '',
    consultationFee: ''
  })

  useEffect(() => {
    fetchDoctors()
  }, [])

  const fetchDoctors = async () => {
    try {
      const data = await getDoctors()
      setDoctors(data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const resetForm = () => {
    setFormData({
      name: '',
      specialization: '',
      experience: '',
      qualification: '',
      rating: '',
      reviewCount: '',
      description: '',
      image: '',
      availableDays: '',
      consultationFee: ''
    })
    setEditId(null)
    setShowForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const doctorData = {
      ...formData,
      experience: Number(formData.experience),
      rating: Number(formData.rating),
      reviewCount: Number(formData.reviewCount),
      consultationFee: Number(formData.consultationFee),
      availableDays: formData.availableDays.split(',').map((day) => day.trim())
    }

    try {
      if (editId) {
        await updateDoctor(editId, doctorData)
      } else {
        await addDoctor({
          id: Date.now().toString(),
          ...doctorData
        })
      }

      await fetchDoctors()
      resetForm()
    } catch (error) {
      console.log(error)
    }
  }

  const handleEdit = (doctor) => {
    setEditId(doctor.id)

    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      qualification: doctor.qualification,
      rating: doctor.rating,
      reviewCount: doctor.reviewCount,
      description: doctor.description,
      image: doctor.image,
      availableDays: Array.isArray(doctor.availableDays)
        ? doctor.availableDays.join(', ')
        : doctor.availableDays,
      consultationFee: doctor.consultationFee
    })

    setShowForm(true)
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this doctor?')

    if (!confirmDelete) {
      return
    }

    try {
      await deleteDoctor(id)
      await fetchDoctors()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="admin-manage-page">
      <section className="page-section">
        <div className="container">
          <div className="admin-header">
            <div>
              <span className="petcare-badge"><FaUserMd /> Doctor Management</span>
              <h1>Manage Veterinarians</h1>
              <p>Add, update and manage the veterinary doctors available at PetCare.</p>
            </div>

            <button className="petcare-btn" onClick={() => setShowForm(!showForm)}>
              <FaPlus /> Add Doctor
            </button>
          </div>

          {showForm && (
            <div className="admin-form-card">
              <div className="admin-form-header">
                <div>
                  <span className="petcare-badge">{editId ? 'Edit Doctor' : 'New Doctor'}</span>
                  <h2>{editId ? 'Update veterinarian' : 'Add a veterinarian'}</h2>
                </div>

                <button onClick={resetForm}>Cancel</button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label>Doctor Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control petcare-form-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Specialization</label>
                    <input
                      type="text"
                      name="specialization"
                      className="form-control petcare-form-control"
                      value={formData.specialization}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Experience</label>
                    <input
                      type="number"
                      name="experience"
                      className="form-control petcare-form-control"
                      value={formData.experience}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Qualification</label>
                    <input
                      type="text"
                      name="qualification"
                      className="form-control petcare-form-control"
                      value={formData.qualification}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Consultation Fee</label>
                    <input
                      type="number"
                      name="consultationFee"
                      className="form-control petcare-form-control"
                      value={formData.consultationFee}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Rating</label>
                    <input
                      type="number"
                      name="rating"
                      className="form-control petcare-form-control"
                      value={formData.rating}
                      onChange={handleChange}
                      min="0"
                      max="5"
                      step="0.1"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Review Count</label>
                    <input
                      type="number"
                      name="reviewCount"
                      className="form-control petcare-form-control"
                      value={formData.reviewCount}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Available Days</label>
                    <input
                      type="text"
                      name="availableDays"
                      className="form-control petcare-form-control"
                      placeholder="Mon, Tue, Wed"
                      value={formData.availableDays}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label>Image URL</label>
                    <input
                      type="url"
                      name="image"
                      className="form-control petcare-form-control"
                      value={formData.image}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label>Description</label>
                    <textarea
                      name="description"
                      className="form-control petcare-form-control"
                      rows="4"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="petcare-btn">
                      {editId ? 'Update Doctor' : 'Add Doctor'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <span className="petcare-badge">Veterinary Team</span>
                <h2>All Doctors</h2>
              </div>

              <span>{doctors.length} doctors</span>
            </div>

            <div className="admin-doctor-list">
              {doctors.map((doctor) => (
                <div className="admin-doctor-row" key={doctor.id}>
                  <img src={doctor.image} alt={doctor.name} />

                  <div className="admin-doctor-info">
                    <h3>{doctor.name}</h3>
                    <p>{doctor.specialization}</p>

                    <div>
                      <span><FaStar /> {doctor.rating}</span>
                      <span>{doctor.experience} years experience</span>
                      <span>₹{doctor.consultationFee}</span>
                    </div>
                  </div>

                  <div className="admin-row-actions">
                    <button onClick={() => handleEdit(doctor)}>
                      <FaEdit /> Edit
                    </button>

                    <button onClick={() => handleDelete(doctor.id)}>
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ManageDoctors