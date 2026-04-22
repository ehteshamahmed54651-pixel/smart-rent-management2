import React, { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../blockchain/contract";

const propertyList = [
  {
    id: 1,
    name: "Green Residency",
    location: "Pune",
    price: 22000,
    image: "https://picsum.photos/600/400?11",
  },
  {
    id: 2,
    name: "Sea View",
    location: "Goa",
    price: 55000,
    image: "https://picsum.photos/600/400?12",
  },
  {
    id: 3,
    name: "Hilltop",
    location: "Manali",
    price: 30000,
    image: "https://picsum.photos/600/400?13",
  },
  {
    id: 4,
    name: "City Palace",
    location: "Mumbai",
    price: 48000,
    image: "https://picsum.photos/600/400?14",
  },
  {
    id: 5,
    name: "Lake House",
    location: "Udaipur",
    price: 35000,
    image: "https://picsum.photos/600/400?15",
  },
  {
    id: 6,
    name: "Royal Nest",
    location: "Jaipur",
    price: 27000,
    image: "https://picsum.photos/600/400?16",
  },
];

function Properties() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [search, setSearch] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async (property) => {
    try {
      if (!window.ethereum) {
        alert("MetaMask is not installed");
        return;
      }

      setIsProcessing(true);

      await window.ethereum.request({ method: "eth_requestAccounts" });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      console.log("CONTRACT_ADDRESS =", CONTRACT_ADDRESS);
      console.log("CONTRACT_ABI =", CONTRACT_ABI);
      const contract = new ethers.Contract(
          CONTRACT_ADDRESS,
          CONTRACT_ABI,
          signer
      );

      const paymentId = "PAY" + Date.now();
      const tenantName = "Demo User";
      const propertyName = property.name;
      const amount = property.price;
      const receiptHash =
          "hash_" + Math.random().toString(36).substring(2, 10);

      const tx = await contract.recordPayment(
          paymentId,
          tenantName,
          propertyName,
          amount,
          receiptHash
      );

      alert("Transaction sent. Confirm it in MetaMask.");

      const receipt = await tx.wait();

      console.log("Blockchain Payment Stored");
      console.log("Payment ID:", paymentId);
      console.log("Tenant Name:", tenantName);
      console.log("Property Name:", propertyName);
      console.log("Amount:", amount);
      console.log("Receipt Hash:", receiptHash);
      console.log("Transaction Hash:", receipt.hash);

      alert("Payment stored on blockchain successfully!");

      setSelectedProperty(null);
    } catch (error) {
      console.error("Blockchain transaction failed:", error);
      alert("Transaction failed. Check console for details.");
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredProperties = propertyList.filter((property) => {
    const matchesSearch =
        property.name.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
        filterLocation === "" || property.location === filterLocation;

    return matchesSearch && matchesLocation;
  });

  return (
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">SmartRent</h1>
          <div className="space-x-6 text-lg">
            <a href="/" className="hover:text-blue-600">
              Home
            </a>
            <a href="/properties" className="hover:text-blue-600">
              Properties
            </a>
            <a href="/tenants" className="hover:text-blue-600">
              Tenants
            </a>
            <a href="/payments" className="hover:text-blue-600">
              Payments
            </a>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-6 py-8">
          <h2 className="text-4xl font-bold text-center mb-8">
            🏠 Explore All Properties
          </h2>

          <div className="flex flex-col md:flex-row gap-4 mb-8 justify-center">
            <input
                type="text"
                placeholder="Search by property or location..."
                className="border rounded-lg px-4 py-3 w-full md:w-80"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                className="border rounded-lg px-4 py-3 w-full md:w-60"
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
            >
              <option value="">All Locations</option>
              <option value="Pune">Pune</option>
              <option value="Goa">Goa</option>
              <option value="Manali">Manali</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Udaipur">Udaipur</option>
              <option value="Jaipur">Jaipur</option>
            </select>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
                <div
                    key={property.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
                >
                  <img
                      src={property.image}
                      alt={property.name}
                      className="w-full h-56 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-2xl font-semibold">{property.name}</h3>
                    <p className="text-gray-600 text-lg mt-2">
                      {property.location}
                    </p>
                    <p className="text-blue-700 font-bold text-2xl mt-3">
                      ₹{property.price.toLocaleString()}/month
                    </p>

                    <button
                        onClick={() => setSelectedProperty(property)}
                        className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                      View Details
                    </button>
                  </div>
                </div>
            ))}
          </div>
        </div>

        {selectedProperty && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center px-4">
              <div className="bg-white rounded-xl shadow-xl w-full max-w-xl relative">
                <button
                    onClick={() => setSelectedProperty(null)}
                    className="absolute top-3 right-4 text-3xl text-gray-500 hover:text-black"
                >
                  ×
                </button>

                <img
                    src={selectedProperty.image}
                    alt={selectedProperty.name}
                    className="w-full h-72 object-cover rounded-t-xl"
                />

                <div className="p-6">
                  <h2 className="text-4xl font-bold mb-4">
                    {selectedProperty.name}
                  </h2>
                  <p className="text-xl mb-2">
                    📍 Location: {selectedProperty.location}
                  </p>
                  <p className="text-xl mb-4">
                    💰 Rent: ₹{selectedProperty.price.toLocaleString()}
                  </p>

                  <button
                      onClick={() => handlePayment(selectedProperty)}
                      disabled={isProcessing}
                      className={`px-6 py-3 rounded-lg text-white ${
                          isProcessing
                              ? "bg-gray-400 cursor-not-allowed"
                              : "bg-blue-600 hover:bg-blue-700"
                      }`}
                  >
                    {isProcessing ? "Processing..." : "Book Now"}
                  </button>
                </div>
              </div>
            </div>
        )}
      </div>
  );
}

export default Properties;