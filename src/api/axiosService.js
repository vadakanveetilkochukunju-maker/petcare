import axiosInstance from "./axiosInstance"

export const getDoctors = async () => {
  const response = await axiosInstance.get("/doctors")
  return response.data
}

export const getDoctor = async (id) => {
  const response = await axiosInstance.get(`/doctors/${id}`)
  return response.data
}

export const addDoctor = async (data) => {
  const response = await axiosInstance.post("/doctors", data)
  return response.data
}

export const updateDoctor = async (id, data) => {
  const response = await axiosInstance.put(`/doctors/${id}`, data)
  return response.data
}

export const deleteDoctor = async (id) => {
  const response = await axiosInstance.delete(`/doctors/${id}`)
  return response.data
}

export const getServices = async () => {
  const response = await axiosInstance.get("/services")
  return response.data
}

export const getServiceById = async (id) => {
  const response = await axiosInstance.get(`/services/${id}`)
  return response.data
}

export const getService = async (id) => {
  const response = await axiosInstance.get(`/services/${id}`)
  return response.data
}

export const addService = async (data) => {
  const response = await axiosInstance.post("/services", data)
  return response.data
}

export const updateService = async (id, data) => {
  const response = await axiosInstance.put(`/services/${id}`, data)
  return response.data
}

export const deleteService = async (id) => {
  const response = await axiosInstance.delete(`/services/${id}`)
  return response.data
}

export const getCategories = async () => {
  const response = await axiosInstance.get("/categories")
  return response.data
}

export const addCategory = async (data) => {
  const response = await axiosInstance.post("/categories", data)
  return response.data
}

export const updateCategory = async (id, data) => {
  const response = await axiosInstance.put(`/categories/${id}`, data)
  return response.data
}

export const deleteCategory = async (id) => {
  const response = await axiosInstance.delete(`/categories/${id}`)
  return response.data
}

export const getPets = async () => {
  const response = await axiosInstance.get("/pets")
  return response.data
}

export const getPet = async (id) => {
  const response = await axiosInstance.get(`/pets/${id}`)
  return response.data
}

export const addPet = async (data) => {
  const response = await axiosInstance.post("/pets", data)
  return response.data
}

export const updatePet = async (id, data) => {
  const response = await axiosInstance.put(`/pets/${id}`, data)
  return response.data
}

export const deletePet = async (id) => {
  const response = await axiosInstance.delete(`/pets/${id}`)
  return response.data
}

export const getAppointments = async () => {
  const response = await axiosInstance.get("/appointments")
  return response.data
}

export const getAppointment = async (id) => {
  const response = await axiosInstance.get(`/appointments/${id}`)
  return response.data
}

export const addAppointment = async (data) => {
  const response = await axiosInstance.post("/appointments", data)
  return response.data
}

export const updateAppointment = async (id, data) => {
  const response = await axiosInstance.put(`/appointments/${id}`, data)
  return response.data
}

export const deleteAppointment = async (id) => {
  const response = await axiosInstance.delete(`/appointments/${id}`)
  return response.data
}

export const getFavorites = async () => {
  const response = await axiosInstance.get("/favorites")
  return response.data
}

export const addFavorite = async (data) => {
  const response = await axiosInstance.post("/favorites", data)
  return response.data
}

export const deleteFavorite = async (id) => {
  const response = await axiosInstance.delete(`/favorites/${id}`)
  return response.data
}

export const getUsers = async () => {
  const response = await axiosInstance.get("/users")
  return response.data
}

export const getPetById = async (id) => {
  const response = await axiosInstance.get(`/pets/${id}`)
  return response.data
}