import { Link } from 'react-router-dom'
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa'

function PetCard({ pet, onEdit, onDelete }) {

  return (
    <div className="pet-card">
      <div className="pet-card-image">
        <img src={pet.image} alt={pet.name} />
      </div>

      <div className="pet-card-content">
        <span className="petcare-badge">{pet.type}</span>
        <h3>{pet.name}</h3>
        <p>{pet.breed}</p>

        <div className="pet-card-info">
          <span>{pet.age} years</span>
          <span>{pet.gender}</span>
          <span>{pet.weight}</span>
        </div>

        <div className="pet-card-actions">
          <Link to={`/pets/${pet.id}`} className="petcare-btn">
            <FaEye /> Health Profile
          </Link>

          <button onClick={() => onEdit(pet)} title="Edit pet">
            <FaEdit />
          </button>

          <button onClick={() => onDelete(pet.id)} title="Delete pet">
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  )
}

export default PetCard