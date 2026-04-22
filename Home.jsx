import React from "react";
import { useNavigate } from "react-router-dom";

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

function Home() {
    const navigate = useNavigate();

    return (
        <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
            <section className="text-center py-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
                <h1 className="text-5xl font-bold mb-4">Find Your Perfect Home</h1>
                <p className="text-lg mb-6">
                    Explore affordable and luxurious properties with SmartRent.
                </p>
            </section>

            <section id="featured" className="p-8 container mx-auto">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    🏠 Featured Properties
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dummyProperties.map((p) => (
                        <div
                            key={p.id}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
                        >
                            <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {p.name}
                                </h3>
                                <p className="text-sm text-gray-600">{p.location}</p>
                                <p className="text-indigo-700 font-medium mt-2">
                                    ₹{p.price.toLocaleString()} / month
                                </p>

                                <button
                                    onClick={() => navigate(`/property/${p.id}`)}
                                    className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;