import { Link } from 'react-router-dom'
import { FaHeart, FaTrash, FaStar, FaBriefcaseMedical } from 'react-icons/fa'
import { useFavorites } from '../context/FavoritesContext'
import EmptyState from '../components/EmptyState'

function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites()

  const favoriteDoctors = favorites.filter((item) => item.itemType === 'doctor')
  const favoriteServices = favorites.filter((item) => item.itemType === 'service')

  return (
    <div className="favorites-page">
      <section className="page-section">
        <div className="container">
          <div className="section-title">
            <span className="petcare-badge"><FaHeart /> Your Favorites</span>
            <h1>Care you want to keep close</h1>
            <p>Save your favorite doctors and services so you can find them quickly whenever your pet needs care.</p>
          </div>

          <div className="favorites-section">
            <div className="favorites-heading">
              <div>
                <h2>Favorite Doctors</h2>
                <span>{favoriteDoctors.length} saved</span>
              </div>
            </div>

            {favoriteDoctors.length === 0 ? (
              <EmptyState title="No favorite doctors" message="Save a doctor you like and they will appear here." />
            ) : (
              <div className="row g-4">
                {favoriteDoctors.map((doctor) => (
                  <div className="col-lg-4 col-md-6" key={doctor.id}>
                    <div className="favorite-card">
                      <img src={doctor.image} alt={doctor.name} />

                      <div className="favorite-card-content">
                        <span className="doctor-specialization">{doctor.category}</span>
                        <h3>{doctor.name}</h3>
                        <p>{doctor.specialization}</p>

                        <div className="favorite-card-info">
                          <span><FaStar /> {doctor.rating}</span>
                          <span><FaBriefcaseMedical /> Doctor</span>
                        </div>

                        <div className="favorite-card-actions">
                          <Link to={`/doctors/${doctor.itemId}`} className="petcare-btn">
                            View Profile
                          </Link>

                          <button onClick={() => removeFromFavorites(doctor.itemId, 'doctor')}>
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="favorites-section">
            <div className="favorites-heading">
              <div>
                <h2>Favorite Services</h2>
                <span>{favoriteServices.length} saved</span>
              </div>
            </div>

            {favoriteServices.length === 0 ? (
              <EmptyState title="No favorite services" message="Save a service you may need later and it will appear here." />
            ) : (
              <div className="row g-4">
                {favoriteServices.map((service) => (
                  <div className="col-lg-4 col-md-6" key={service.id}>
                    <div className="favorite-card">
                      <img src={service.image} alt={service.name} />

                      <div className="favorite-card-content">
                        <span className="service-category">{service.category}</span>
                        <h3>{service.name}</h3>
                        <p>{service.category}</p>

                        <div className="favorite-card-info">
                          <span><FaStar /> {service.rating}</span>
                          <span>₹{service.price}</span>
                        </div>

                        <div className="favorite-card-actions">
                          <Link to={`/services/${service.itemId}`} className="petcare-btn">
                            View Service
                          </Link>

                          <button onClick={() => removeFromFavorites(service.itemId, 'service')}>
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Favorites