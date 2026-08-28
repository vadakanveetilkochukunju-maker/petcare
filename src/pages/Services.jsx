import { useEffect, useState } from 'react'
import { FaSearch, FaFilter } from 'react-icons/fa'
import ServiceCard from '../components/ServiceCard'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import { getCategories, getServices } from '../api/axiosService'

function Services() {
  const [services, setServices] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const [loading, setLoading] = useState(true)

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
    } finally {
      setLoading(false)
    }
  }

  const filteredServices = services
    .filter((service) => service.name.toLowerCase().includes(search.toLowerCase()))
    .filter((service) => category === '' || service.category === category)
    .sort((a, b) => {
      if (sort === 'rating') {
        return b.rating - a.rating
      }

      if (sort === 'price-low') {
        return a.price - b.price
      }

      if (sort === 'price-high') {
        return b.price - a.price
      }

      return 0
    })

  return (
    <div className="services-page">
      <section className="page-section">
        <div className="container">
          <div className="section-title">
            <span className="petcare-badge"><FaFilter /> Pet Care Services</span>
            <h1>Care designed for every little paw</h1>
            <p>Explore our veterinary and wellness services and find the right care for your pet.</p>
          </div>

          <div className="services-filter">
            <div className="service-search">
              <FaSearch />
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">Sort By</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {loading ? (
            <Loading />
          ) : filteredServices.length === 0 ? (
            <EmptyState title="No services found" message="Try changing your search or filter options." />
          ) : (
            <div className="row g-4">
              {filteredServices.map((service) => (
                <div className="col-lg-4 col-md-6" key={service.id}>
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Services
