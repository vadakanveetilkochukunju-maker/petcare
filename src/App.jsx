import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer.jsx'

import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetails from './pages/ServiceDetails'
import Doctors from './pages/Doctors'
import DoctorDetails from './pages/DoctorDetails'
import MyPets from './pages/MyPets.jsx'
import BookAppointment from './pages/BookAppointment'
import Favorites from './pages/Favorites'
import MyAppointments from './pages/MyAppointments'
import AppointmentDetails from './pages/AppointmentDetails'
import Dashboard from './pages/admin/Dashboard'
import ManageDoctors from './pages/admin/ManageDoctors'
import ManageServices from './pages/admin/ManageServices'
import ManageCategories from './pages/admin/ManageCategories'
import ManageAppointments from './pages/admin/ManageAppointments'
import PetHealthProfile from './pages/PetHealthProfile.jsx'
import FavoritesProvider from './context/FavoritesContext.jsx'

function App() {

  return (
    <>
    <FavoritesProvider>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<DoctorDetails />} />
        <Route path="/pets" element={<MyPets />} />
        <Route path="/appointments/book" element={<BookAppointment />} />
        <Route path="/appointments" element={<MyAppointments />} />
        <Route path="/appointments/:id" element={<AppointmentDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/doctors" element={<ManageDoctors />} />
        <Route path="/admin/services" element={<ManageServices />} />
        <Route path="/admin/categories" element={<ManageCategories />} />
        <Route path="/admin/appointments" element={<ManageAppointments />} />
        <Route path="/pets/:id" element={<PetHealthProfile />} />
      </Routes>
      <Footer />
      </FavoritesProvider>
    </>
  )
}

export default App

