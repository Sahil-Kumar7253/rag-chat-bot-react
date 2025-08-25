const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { getDb } = require('../services/databaseServices');
const config = require('../configfile');

const SALT_ROUNDS = 10;

async function registerController(req, res) {
    const { name, email, password, adminSecretKey } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password are required" });
    }
 
    let role = 'user';
    if (adminSecretKey && adminSecretKey === config.ADMIN_SECRET_KEY) {
        role = 'admin';
    }

    try{
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        const result = await getDb().run(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role || 'user']
        );

        return res.status(201).json({ message: "User registered successfully", userId: result.lastID });
    }catch(e){
        if (e.message.includes("UNIQUE constraint failed")) {
            return res.status(400).json({ error: "Email already in use" });
        }
        console.error("Error in registerController:", e);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

async function loginController(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }
    try{
        const user = await getDb().get('SELECT * FROM users WHERE email = ?', [email]);
        if (!user) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const payload = { id: user.id, name: user.name, email: user.email, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY);
        return res.status(200).json({ message: "Login successful", token });
    }catch(e){
        console.error("Error in loginController:", e);
        return res.status(500).json({ error: "Internal Server Error" });
    } 
}

module.exports = {
    registerController,
    loginController
};