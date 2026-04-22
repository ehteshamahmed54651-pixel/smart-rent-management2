import React, { useEffect, useState } from "react";
import axios from "axios";

function TenantDashboard() {
    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        axios
            .get("http://localhost:5001/api/dashboard/tenant/Rahul Mehta")
            .then((res) => {
                setDashboard(res.data);
            })
            .catch((err) => {
                console.log("Failed to fetch tenant dashboard data:", err);
            });
    }, []);

    if (!dashboard) {
        return <div className="p-8 text-center">Loading tenant dashboard...</div>;
    }

    const { tenant, latestPayment } = dashboard;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold text-center mb-8">👤 Tenant Dashboard</h1>

            <div className="max-w-4xl mx-auto grid gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold mb-4">Tenant Information</h2>
                    <p><strong>Name:</strong> {tenant.name}</p>
                    <p><strong>Email:</strong> {tenant.email}</p>
                    <p><strong>Phone:</strong> {tenant.phone}</p>
                    <p><strong>Property:</strong> {tenant.propertyName}</p>
                    <p><strong>Lease Start:</strong> {tenant.leaseStart}</p>
                    <p><strong>Lease End:</strong> {tenant.leaseEnd}</p>
                    <p><strong>Status:</strong> {tenant.status}</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold mb-4">Latest Payment</h2>

                    {latestPayment ? (
                        <>
                            <p><strong>Amount:</strong> ₹{latestPayment.amount.toLocaleString()}</p>
                            <p><strong>Due Date:</strong> {latestPayment.dueDate}</p>
                            <p><strong>Paid Date:</strong> {latestPayment.paidDate || "Not Paid"}</p>
                            <p><strong>Status:</strong> {latestPayment.status}</p>
                            <p><strong>Receipt Hash:</strong> {latestPayment.receiptHash || "N/A"}</p>
                            <p><strong>Blockchain Tx Hash:</strong> {latestPayment.blockchainTxHash || "N/A"}</p>
                        </>
                    ) : (
                        <p>No payment records found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TenantDashboard;