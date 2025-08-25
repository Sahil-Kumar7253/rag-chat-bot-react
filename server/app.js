const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
const { createChatRouter } = require('./Routes/chatRoutes');
const { createChatController } = require('./Controllers/chatControllers');
const { initializeCollection } = require('./services/chromaService');
const { GEMINI_API_KEY } = require('./configfile');
const adminRoutes = require('./Routes/adminRoutes');
const authRoutes = require('./Routes/authRoutes');

port = process.env.PORT || 5000;
const gemini = GEMINI_API_KEY 

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Gemini Key: ${gemini}`);
});

app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);

// async function startServer() {
//     const collection = await initializeCollection();
//     console.log("ChromaDB collection initialized.");
//     const chatController = createChatController(collection);
//     const chatRouter = createChatRouter(chatController);
//     app.use('/api', chatRouter);
// }

// startServer();

module.exports = app;