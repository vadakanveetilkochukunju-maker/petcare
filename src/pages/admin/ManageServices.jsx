import { useEffect, useState } from 'react'
import { FaEdit, FaPlus, FaStar, FaStethoscope, FaTrash } from 'react-icons/fa'
import { addService, deleteService, getCategories, getServices, updateService } from '../../api/axiosService'

function ManageServices() {
  const [services, setServices] = useState([])
  const [categories, setCategories] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    duration: '',
    rating: '',
    description: '',
    image: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const servicesData = await getServices()
      const categoriesData = await getCategories()

      setServices(servicesData)
      setCategories(categoriesData)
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
      category: '',
      price: '',
      duration: '',
      rating: '',
      description: '',
      image: ''
    })
    setEditId(null)
    setShowForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const serviceData = {
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating)
    }

    try {
      if (editId) {
        await updateService(editId, serviceData)
      } else {
        await addService({
          id: Date.now().toString(),
          ...serviceData
        })
      }

      await fetchData()
      resetForm()
    } catch (error) {
      console.log(error)
    }
  }

  const handleEdit = (service) => {
    setEditId(service.id)

    setFormData({
      name: service.name,
      category: service.category,
      price: service.price,
      duration: service.duration,
      rating: service.rating,
      description: service.description,
      image: service.image
    })

    setShowForm(true)
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this service?')

    if (!confirmDelete) {
      return
    }

    try {
      await deleteService(id)
      await fetchData()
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
              <span className="petcare-badge"><FaStethoscope /> Service Management</span>
              <h1>Manage Services</h1>
              <p>Add, update and manage the veterinary services offered by PetCare.</p>
            </div>

            <button className="petcare-btn" onClick={() => setShowForm(!showForm)}>
              <FaPlus /> Add Service
            </button>
          </div>

          {showForm && (
            <div className="admin-form-card">
              <div className="admin-form-header">
                <div>
                  <span className="petcare-badge">{editId ? 'Edit Service' : 'New Service'}</span>
                  <h2>{editId ? 'Update service' : 'Add a service'}</h2>
                </div>

                <button onClick={resetForm}>Cancel</button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label>Service Name</label>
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
                    <label>Category</label>
                    <select
                      name="category"
                      className="form-select petcare-form-control"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label>Price</label>
                    <input
                      type="number"
                      name="price"
                      className="form-control petcare-form-control"
                      value={formData.price}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label>Duration</label>
                    <input
                      type="text"
                      name="duration"
                      className="form-control petcare-form-control"
                      placeholder="30 mins"
                      value={formData.duration}
                      onChange={handleChange}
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
                      {editId ? 'Update Service' : 'Add Service'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <span className="petcare-badge">PetCare Services</span>
                <h2>All Services</h2>
              </div>

              <span>{services.length} services</span>
            </div>

            <div className="admin-service-list">
              {services.map((service) => (
                <div className="admin-service-row" key={service.id}>
                  <img src={service.image} alt={service.name} />

                  <div className="admin-service-info">
                    <span>{service.category}</span>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>

                    <div>
                      <span><FaStar /> {service.rating}</span>
                      <span>{service.duration}</span>
                      <span>₹{service.price}</span>
                    </div>
                  </div>

                  <div className="admin-row-actions">
                    <button onClick={() => handleEdit(service)}>
                      <FaEdit /> Edit
                    </button>

                    <button onClick={() => handleDelete(service.id)}>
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

export default ManageServices