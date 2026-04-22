import React from "react";
import { useParams } from "react-router-dom";

const dummyProperties = [
    {
        id: 1,
        name: "Luxury Apartment",
        location: "Mumbai",
        price: 45000,
        image: "https://picsum.photos/600/400?1",
        description: "A spacious luxury apartment in Mumbai with modern amenities.",
    },
    {
        id: 2,
        name: "Cozy Flat",
        location: "Delhi",
        price: 25000,
        image: "https://picsum.photos/600/400?2",
        description: "A comfortable flat in Delhi, ideal for small families.",
    },
    {
        id: 3,
        name: "Studio Lot",
        location: "Bengaluru",
        price: 18000,
        image: "https://picsum.photos/600/400?3",
        description: "Affordable studio space in Bengaluru, suitable for professionals.",
    },
];

function PropertyDetails() {
    const { id } = useParams();

    const property = dummyProperties.find((p) => p.id === parseInt(id));

    if (!property) {
        return (
            <div className="p-8">
                <h2 className="text-2xl font-bold">Property not found</h2>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-8">
            <img
                src={property.image}
                alt={property.name}
                className="w-full h-96 object-cover rounded-xl mb-6"
            />

            <h1 className="text-4xl font-bold mb-2">{property.name}</h1>
            <p className="text-lg text-gray-600 mb-2">{property.location}</p>
            <p className="text-2xl text-indigo-600 font-semibold mb-4">
                ₹{property.price.toLocaleString()} / month
            </p>
            <p className="text-gray-700 leading-7">{property.description}</p>
        </div>
    );
}

export default PropertyDetails;