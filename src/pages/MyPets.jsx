import { useEffect, useState } from 'react'
import { FaPaw, FaPlus } from 'react-icons/fa'
import { getPets, addPet, updatePet, deletePet } from '../api/axiosService'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import PetCard from '../components/PetCard'

function MyPets() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    type: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    weight: '',
    image: '',
    ownerName: 'PetCare User'
  })

  useEffect(() => {
    fetchPets()
  }, [])

  const fetchPets = async () => {
    try {
      const data = await getPets()
      setPets(data)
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

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (editId) {
        const data = await updatePet(editId, formData)

        setPets(
          pets.map((pet) => pet.id === editId ? data : pet)
        )
      } else {
        const data = await addPet(formData)
        setPets([...pets, data])
      }

      resetForm()
    } catch (error) {
      console.log(error)
    }
  }

  const handleEdit = (pet) => {
    setFormData({
      name: pet.name,
      type: pet.type,
      breed: pet.breed,
      age: pet.age,
      gender: pet.gender,
      weight: pet.weight,
      image: pet.image,
      ownerName: pet.ownerName
    })

    setEditId(pet.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this pet?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      await deletePet(id)
      setPets(pets.filter((pet) => pet.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'Dog',
      breed: '',
      age: '',
      gender: 'Male',
      weight: '',
      image: '',
      ownerName: 'PetCare User'
    })

    setEditId(null)
    setShowForm(false)
  }

  return (
    <div className="my-pets-page">
      <section className="page-section">
        <div className="container">

          <div className="pets-header">
            <div>
              <span className="petcare-badge">
                <FaPaw /> My Pets
              </span>

              <h1>Your pets, all in one place</h1>

              <p>
                Keep your pets' basic information and health profiles organized with PetCare.
              </p>
            </div>

            <button
              className="petcare-btn"
              onClick={() => setShowForm(true)}
            >
              <FaPlus /> Add Pet
            </button>
          </div>

          {showForm && (
            <div className="pet-form-card">

              <div className="pet-form-header">
                <div>
                  <span className="petcare-badge">
                    {editId ? 'Edit Pet' : 'New Pet'}
                  </span>

                  <h2>
                    {editId ? 'Update pet information' : 'Add your pet'}
                  </h2>
                </div>

                <button
                  className="form-close-btn"
                  onClick={resetForm}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label>Pet Name</label>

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
                    <label>Pet Type</label>

                    <select
                      name="type"
                      className="form-select petcare-form-control"
                      value={formData.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Rabbit">Rabbit</option>
                      <option value="Bird">Bird</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label>Breed</label>

                    <input
                      type="text"
                      name="breed"
                      className="form-control petcare-form-control"
                      value={formData.breed}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <label>Age</label>

                    <input
                      type="number"
                      name="age"
                      className="form-control petcare-form-control"
                      value={formData.age}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <label>Gender</label>

                    <select
                      name="gender"
                      className="form-select petcare-form-control"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label>Weight</label>

                    <input
                      type="text"
                      name="weight"
                      className="form-control petcare-form-control"
                      placeholder="Example: 12 kg"
                      value={formData.weight}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Image URL</label>

                    <input
                      type="url"
                      name="image"
                      className="form-control petcare-form-control"
                      placeholder="Enter pet image URL"
                      value={formData.image}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label>Owner Name</label>

                    <input
                      type="text"
                      name="ownerName"
                      className="form-control petcare-form-control"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <div className="pet-form-actions">

                  <button
                    type="button"
                    className="petcare-btn-outline"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="petcare-btn"
                  >
                    {editId ? 'Update Pet' : 'Save Pet'}
                  </button>

                </div>
              </form>
            </div>
          )}

          {loading ? (
            <Loading />
          ) : pets.length === 0 ? (
            <EmptyState
              title="No pets added yet"
              message="Add your first pet to create their PetCare health profile."
            />
          ) : (
            <div className="row g-4">
              {pets.map((pet) => (
                <div className="col-lg-4 col-md-6" key={pet.id}>
                  <PetCard
                    pet={pet}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </div>
  )
}

export default MyPets