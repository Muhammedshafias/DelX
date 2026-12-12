
import { createContext, useContext, useEffect, useState } from 'react'

const ShortlistContext = createContext()

export function ShortlistProvider({ children }) {

  const [shortlist, setShortlist] = useState(() => {
    try {
      const savedProducts = localStorage.getItem('delx-shortlist')
      return savedProducts ? JSON.parse(savedProducts) : []
    } catch {
      return []
    }
  })

  // Save shortlist whenever it changes
  useEffect(() => {
    localStorage.setItem('delx-shortlist', JSON.stringify(shortlist))
  }, [shortlist])

  // Add product to shortlist
  const addToShortlist = (product) => {
    setShortlist((previous) => {
      const alreadyExists = previous.some(
        (item) => item.id === product.id
      )

      if (alreadyExists) {
        return previous
      }

      return [...previous, product]
    })
  }

  // Remove product from shortlist
  const removeFromShortlist = (productId) => {
    setShortlist((previous) =>
      previous.filter((item) => item.id !== productId)
    )
  }

  // Check whether product is already saved
  const isShortlisted = (productId) => {
    return shortlist.some((item) => item.id === productId)
  }

  return (
    <ShortlistContext.Provider
      value={{
        shortlist,
        addToShortlist,
        removeFromShortlist,
        isShortlisted
      }}
    >
      {children}
    </ShortlistContext.Provider>
  )
}

export function useShortlist() {
  const context = useContext(ShortlistContext)

  if (!context) {
    throw new Error(
      'useShortlist must be used inside ShortlistProvider'
    )
  }

  return context
}
