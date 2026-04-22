import React, { useEffect, useState } from "react";
import axios from "axios";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../blockchain/contract";

function Payments() {
  const [payments, setPayments] = useState([]);

  const fetchPayments = () => {
    axios
        .get("http://localhost:5001/api/payments")
        .then((res) => {
          setPayments(res.data);
        })
        .catch((err) => {
          console.log("Failed to fetch payments:", err);
        });
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const generateReceiptHash = async (payment) => {
    const raw = `${payment._id}-${payment.tenantName}-${payment.propertyName}-${payment.amount}-${payment.dueDate}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(raw);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  };

  const recordOnBlockchain = async (payment) => {
    if (!window.ethereum) {
      alert("MetaMask not detected");
      return null;
    }

    await window.ethereum.request({ method: "eth_requestAccounts" });

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

    const receiptHash = await generateReceiptHash(payment);

    const tx = await contract.recordPayment(
        payment._id,
        payment.tenantName,
        payment.propertyName,
        payment.amount,
        receiptHash
    );

    const receipt = await tx.wait();

    return {
      receiptHash,
      blockchainTxHash: receipt.hash,
    };
  };

  const markAsPaid = async (payment) => {
    try {
      const today = new Date().toISOString().split("T")[0];

      // 1. update DB status first
      await axios.patch(`http://localhost:5001/api/payments/${payment._id}`, {
        status: "paid",
        paidDate: today,
      });

      // 2. record on real blockchain
      const proof = await recordOnBlockchain(payment);

      if (proof) {
        // 3. save real tx hash + receipt hash in DB
        await axios.patch(`http://localhost:5001/api/payments/${payment._id}`, {
          status: "paid",
          paidDate: today,
          receiptHash: proof.receiptHash,
          blockchainTxHash: proof.blockchainTxHash,
        });
      }

      fetchPayments();
    } catch (error) {
      console.log("Failed to update payment:", error);
    }
  };

  const recordProofOnly = async (payment) => {
    try {
      const proof = await recordOnBlockchain(payment);

      if (proof) {
        await axios.patch(`http://localhost:5001/api/payments/${payment._id}`, {
          receiptHash: proof.receiptHash,
          blockchainTxHash: proof.blockchainTxHash,
        });
      }

      fetchPayments();
    } catch (error) {
      console.log("Failed to record blockchain proof:", error);
    }
  };

  return (
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-center mb-8">💳 Rent Payments</h1>

        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="w-full text-left border-collapse">
            <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4">Tenant</th>
              <th className="p-4">Property</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Due Date</th>
              <th className="p-4">Paid Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Proof</th>
              <th className="p-4">Action</th>
            </tr>
            </thead>

            <tbody>
            {payments.map((payment) => (
                <tr key={payment._id} className="border-b hover:bg-gray-50 align-top">
                  <td className="p-4">{payment.tenantName}</td>
                  <td className="p-4">{payment.propertyName}</td>
                  <td className="p-4">₹{payment.amount.toLocaleString()}</td>
                  <td className="p-4">{payment.dueDate}</td>
                  <td className="p-4">
                    {payment.paidDate ? payment.paidDate : "Not Paid"}
                  </td>
                  <td className="p-4">
                  <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          payment.status === "paid"
                              ? "bg-green-100 text-green-700"
                              : payment.status === "overdue"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {payment.status}
                  </span>
                  </td>

                  <td className="p-4 text-sm">
                    {payment.blockchainTxHash ? (
                        <div>
                          <p className="font-semibold text-green-700">Verified on Sepolia</p>
                          <p className="break-all">
                            <strong>Receipt:</strong> {payment.receiptHash.slice(0, 18)}...
                          </p>
                          <p className="break-all">
                            <strong>Tx:</strong> {payment.blockchainTxHash.slice(0, 18)}...
                          </p>
                        </div>
                    ) : (
                        <span className="text-gray-500">No proof yet</span>
                    )}
                  </td>

                  <td className="p-4">
                    {payment.status !== "paid" ? (
                        <button
                            onClick={() => markAsPaid(payment)}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                          Mark as Paid
                        </button>
                    ) : payment.status === "paid" && !payment.blockchainTxHash ? (
                        <button
                            onClick={() => recordProofOnly(payment)}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                        >
                          Record Proof
                        </button>
                    ) : (
                        <span className="text-gray-500">Completed</span>
                    )}
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
  );
}

export default Payments;