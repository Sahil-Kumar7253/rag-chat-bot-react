const {getDb} = require('../services/databaseServices');

const getAllUsers = async (req, res) => {
    try {
        const users = await getDb().all('SELECT id, name, email, role FROM users');
        return res.status(200).json({ users });
    } catch (error) {
        console.error("Error in getAllUsers:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

module.exports = {
    getAllUsers,
};