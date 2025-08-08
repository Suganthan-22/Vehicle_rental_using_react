// UserContext.js
import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const UseUser = () => useContext(UserContext)

export default function UserProvider({ children }) {
  const [user, setUser] = useState()

  const addUser = (data) => {
    setUser(data)
  }

  return (
    <UserContext.Provider value={{ user, addUser }}>
      {children}
    </UserContext.Provider>
  )
}
