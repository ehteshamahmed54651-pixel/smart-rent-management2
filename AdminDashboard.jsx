import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        axios
            .get("http://localhost:5001/api/dashboard/admin")
            .then((res) => {
                setDashboard(res.data);
            })
            .catch((err) => {
                console.log("Failed to fetch dashboard data:", err);
            });
    }, []);

    if (!dashboard) {
        return <div className="p-8 text-center">Loading dashboard...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold text-center mb-8">📊 Admin Dashboard</h1>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Total Properties</h2>
                    <p className="text-3xl font-bold text-indigo-600 mt-2">
                        {dashboard.totalProperties}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Total Tenants</h2>
                    <p className="text-3xl font-bold text-indigo-600 mt-2">
                        {dashboard.totalTenants}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Total Payments</h2>
                    <p className="text-3xl font-bold text-indigo-600 mt-2">
                        {dashboard.totalPayments}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Paid Payments</h2>
                    <p className="text-3xl font-bold text-green-600 mt-2">
                        {dashboard.paidPayments}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Unpaid Payments</h2>
                    <p className="text-3xl font-bold text-yellow-600 mt-2">
                        {dashboard.unpaidPayments}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Overdue Payments</h2>
                    <p className="text-3xl font-bold text-red-600 mt-2">
                        {dashboard.overduePayments}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;