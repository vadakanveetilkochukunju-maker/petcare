import { useEffect, useState } from 'react'
import { FaEdit, FaPlus, FaTags, FaTrash } from 'react-icons/fa'
import { addCategory, deleteCategory, getCategories, updateCategory } from '../../api/axiosService'

function ManageCategories() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name.trim()) {
      return
    }

    try {
      if (editId) {
        await updateCategory(editId, {
          name: name.trim()
        })
      } else {
        await addCategory({
          id: Date.now().toString(),
          name: name.trim()
        })
      }

      setName('')
      setEditId(null)
      await fetchCategories()
    } catch (error) {
      console.log(error)
    }
  }

  const handleEdit = (category) => {
    setEditId(category.id)
    setName(category.name)
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this category?')

    if (!confirmDelete) {
      return
    }

    try {
      await deleteCategory(id)
      await fetchCategories()
    } catch (error) {
      console.log(error)
    }
  }

  const handleCancel = () => {
    setName('')
    setEditId(null)
  }

  return (
    <div className="admin-manage-page">
      <section className="page-section">
        <div className="container">
          <div className="admin-header">
            <div>
              <span className="petcare-badge"><FaTags /> Category Management</span>
              <h1>Manage Categories</h1>
              <p>Organize PetCare services into clear and useful categories.</p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-5">
              <div className="admin-form-card category-form-card">
                <div className="admin-form-header">
                  <div>
                    <span className="petcare-badge">
                      {editId ? 'Edit Category' : 'New Category'}
                    </span>
                    <h2>{editId ? 'Update category' : 'Add a category'}</h2>
                  </div>

                  {editId && (
                    <button onClick={handleCancel}>Cancel</button>
                  )}
                </div>

                <form onSubmit={handleSubmit}>
                  <label>Category Name</label>

                  <input
                    type="text"
                    className="form-control petcare-form-control"
                    placeholder="Example: General Care"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />

                  <button type="submit" className="petcare-btn category-submit">
                    <FaPlus />
                    {editId ? 'Update Category' : 'Add Category'}
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="admin-card">
                <div className="admin-card-header">
                  <div>
                    <span className="petcare-badge">Service Groups</span>
                    <h2>All Categories</h2>
                  </div>

                  <span>{categories.length} categories</span>
                </div>

                <div className="category-list">
                  {categories.map((category) => (
                    <div className="category-row" key={category.id}>
                      <div className="category-info">
                        <div className="category-icon">
                          <FaTags />
                        </div>

                        <div>
                          <h3>{category.name}</h3>
                          <span>PetCare service category</span>
                        </div>
                      </div>

                      <div className="admin-row-actions">
                        <button onClick={() => handleEdit(category)}>
                          <FaEdit /> Edit
                        </button>

                        <button onClick={() => handleDelete(category.id)}>
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </div>
                  ))}

                  {categories.length === 0 && (
                    <p>No categories available.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ManageCategories