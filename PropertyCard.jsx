import React from 'react'

function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <img src={property.image} alt={property.name} className="rounded-md w-full h-40 object-cover" />
      <h3 className="text-lg font-semibold mt-2">{property.name}</h3>
      <p className="text-gray-500">{property.location}</p>
      <p className="font-bold text-blue-600 mt-2">₹{property.price}/month</p>
    </div>
  )
}

export default PropertyCard
