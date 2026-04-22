import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">SmartRent</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/properties" className="hover:text-blue-600">Properties</Link>
        <Link to="/tenants" className="hover:text-blue-600">Tenants</Link>
        <Link to="/payments" className="hover:text-blue-600">Payments</Link>
        <Link to="/login" className="hover:text-blue-600">Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
