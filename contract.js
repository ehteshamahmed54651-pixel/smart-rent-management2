export const CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

export const CONTRACT_ABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "_paymentId", "type": "string" },
            { "internalType": "string", "name": "_tenantName", "type": "string" },
            { "internalType": "string", "name": "_propertyName", "type": "string" },
            { "internalType": "uint256", "name": "_amount", "type": "uint256" },
            { "internalType": "string", "name": "_receiptHash", "type": "string" }
        ],
        "name": "recordPayment",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "string", "name": "_paymentId", "type": "string" }
        ],
        "name": "getPayment",
        "outputs": [
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "uint256", "name": "", "type": "uint256" },
            { "internalType": "uint256", "name": "", "type": "uint256" },
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "address", "name": "", "type": "address" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];