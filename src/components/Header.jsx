import { Link } from 'react-router-dom'
import { FaPaw, FaHeart, FaCalendarCheck, FaBars } from 'react-icons/fa'

function Header() {

    return (
        <header className="petcare-header">
            <nav className="navbar navbar-expand-lg">
                <div className="container">
                    <Link to="/" className="navbar-brand petcare-logo">
                        <FaPaw />
                        <span>PetCare</span>
                    </Link>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#petcareNav">
                        <FaBars />
                    </button>

                    <div className="collapse navbar-collapse" id="petcareNav">
                        <ul className="navbar-nav mx-auto">
                            <li className="nav-item">
                                <Link to="/" className="nav-link">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/services" className="nav-link">Services</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/doctors" className="nav-link">Doctors</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/pets" className="nav-link">My Pets</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/appointments" className="nav-link">Appointments</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/favorites" className="nav-link">
                                    <FaHeart /> Favorites
                                </Link>
                            </li>
                        </ul>

                        <Link to="/appointments/book" className="btn petcare-book-btn">
                            <FaCalendarCheck />
                            Book Appointment
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header