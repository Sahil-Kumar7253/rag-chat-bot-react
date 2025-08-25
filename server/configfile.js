// config.js

require("dotenv").config();
const path = require("path");

module.exports = {

    PORT: process.env.PORT || 3001,

    GEMINI_API_KEY: process.env.GEMINI_API_KEY,

    CHROMA_URL: "http://localhost:8000",
    COLLECTION_NAME: "my-document-store",

    DOCUMENT_PATH: path.join(__dirname, "documents"),
    
    ADMIN_SECRET_KEY : process.env.ADMIN_SECRET_KEY
};
