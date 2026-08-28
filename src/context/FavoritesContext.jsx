import { createContext, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext()

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('petcareFavorites')
    return savedFavorites ? JSON.parse(savedFavorites) : []
  })

  useEffect(() => {
    localStorage.setItem('petcareFavorites', JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (itemId, itemType) => {
    return favorites.some(
      (item) => String(item.itemId) === String(itemId) && item.itemType === itemType
    )
  }

  const addToFavorites = (item) => {
    if (!isFavorite(item.itemId, item.itemType)) {
      setFavorites([...favorites, item])
    }
  }

  const removeFromFavorites = (itemId, itemType) => {
    setFavorites(
      favorites.filter(
        (item) => !(String(item.itemId) === String(itemId) && item.itemType === itemType)
      )
    )
  }

  const toggleFavorite = (item) => {
    if (isFavorite(item.itemId, item.itemType)) {
      removeFromFavorites(item.itemId, item.itemType)
    } else {
      addToFavorites(item)
    }
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, addToFavorites, removeFromFavorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => useContext(FavoritesContext)

export default FavoritesProvider