require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Import DB connector
const connectDB = require("./config/db");

// Import services
const ipfsService = require("./services/ipfsService");
const blockchain = require("./services/blockchainService");

// Import routes
const authRoutes = require("./routes/auth");
const patientRoutes = require("./routes/patients");
const docRoutes = require("./routes/documents");
const auditRoutes = require("./routes/audit");
const consentRoutes = require("./routes/consent");

// Initialize Express
const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

ipfsService.init({
  jwt: process.env.PINATA_JWT
});


blockchain.init({
  rpcUrl: process.env.RPC_URL,
  privateKey: process.env.PRIVATE_KEY,
  contractAddress: process.env.CONTRACT_ADDRESS
});

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/documents", docRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/consent", consentRoutes);

// Start server (only once)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
