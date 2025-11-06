const axios = require("axios");
const FormData = require("form-data");

let pinataJWT = null;

function init({ jwt }) {
  pinataJWT = jwt;
  if (!jwt) {
    console.warn("⚠️ No Pinata JWT provided — uploads will fail.");
  } else {
    console.log("✅ Pinata initialized");
  }
}

async function uploadBuffer(buffer, filename = "file.txt") {
  if (!pinataJWT) throw new Error("Pinata not initialized");

  const formData = new FormData();
  formData.append("file", buffer, filename);

  try {
    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      formData,
      {
        maxBodyLength: Infinity, // ✅ correct type
        headers: {
          Authorization: `Bearer ${pinataJWT}`,
          ...formData.getHeaders(),
        },
      }
    );

    // ✅ Return more complete info for debugging
    return {
      cid: response.data.IpfsHash,
      size: response.data.PinSize,
      timestamp: response.data.Timestamp,
    };
  } catch (err) {
    console.error("❌ Pinata upload error:");
    if (err.response?.data) console.error(err.response.data);
    else console.error(err.message);
    throw new Error(
      err.response?.data?.error?.details ||
      err.response?.data?.error ||
      err.response?.data?.message ||
      err.message
    );
  }
}

module.exports = { init, uploadBuffer };
