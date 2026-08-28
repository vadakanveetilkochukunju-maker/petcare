import { useEffect, useState } from 'react'
import { FaSearch, FaFilter } from 'react-icons/fa'
import DoctorCard from '../components/DoctorCard'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import { getDoctors } from '../api/axiosService'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [search, setSearch] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [rating, setRating] = useState('')
  const [sort, setSort] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDoctors()
  }, [])

  const fetchDoctors = async () => {
    try {
      const data = await getDoctors()
      setDoctors(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const specializations = [...new Set(doctors.map((doctor) => doctor.specialization))]

  const filteredDoctors = doctors
    .filter((doctor) => doctor.name.toLowerCase().includes(search.toLowerCase()))
    .filter((doctor) => specialization === '' || doctor.specialization === specialization)
    .filter((doctor) => rating === '' || doctor.rating >= Number(rating))
    .sort((a, b) => {
      if (sort === 'rating') {
        return b.rating - a.rating
      }

      if (sort === 'experience') {
        return b.experience - a.experience
      }

      return 0
    })

  return (
    <div className="doctors-page">
      <section className="page-section">
        <div className="container">
          <div className="section-title">
            <span className="petcare-badge"><FaFilter /> Our Veterinary Team</span>
            <h1>Meet the people behind better pet care</h1>
            <p>Find experienced veterinary professionals who are ready to care for your pet with patience and expertise.</p>
          </div>

          <div className="doctors-filter">
            <div className="doctor-search">
              <FaSearch />
              <input
                type="text"
                placeholder="Search doctors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
              <option value="">All Specializations</option>
              {specializations.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              <option value="">All Ratings</option>
              <option value="4.5">4.5 & above</option>
              <option value="4">4 & above</option>
              <option value="3.5">3.5 & above</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">Sort By</option>
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
            </select>
          </div>

          {loading ? (
            <Loading />
          ) : filteredDoctors.length === 0 ? (
            <EmptyState title="No doctors found" message="Try changing your search or filter options." />
          ) : (
            <div className="row g-4">
              {filteredDoctors.map((doctor) => (
                <div className="col-lg-4 col-md-6" key={doctor.id}>
                  <DoctorCard doctor={doctor} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Doctors
