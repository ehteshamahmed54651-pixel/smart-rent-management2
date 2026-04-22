import React, { useEffect, useState } from "react";
import axios from "axios";

function Tenants() {
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    axios
        .get("http://localhost:5001/api/tenants")
        .then((res) => {
          setTenants(res.data);
        })
        .catch((err) => {
          console.log("Failed to fetch tenants:", err);
        });
  }, []);

  return (
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-center mb-8">👥 Tenants</h1>

        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="w-full text-left border-collapse">
            <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Property</th>
              <th className="p-4">Lease Start</th>
              <th className="p-4">Lease End</th>
              <th className="p-4">Status</th>
            </tr>
            </thead>

            <tbody>
            {tenants.map((tenant) => (
                <tr key={tenant._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{tenant.name}</td>
                  <td className="p-4">{tenant.email}</td>
                  <td className="p-4">{tenant.phone}</td>
                  <td className="p-4">{tenant.propertyName}</td>
                  <td className="p-4">{tenant.leaseStart}</td>
                  <td className="p-4">{tenant.leaseEnd}</td>
                  <td className="p-4">
                  <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          tenant.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-200 text-gray-700"
                      }`}
                  >
                    {tenant.status}
                  </span>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
  );
}

export default Tenants;