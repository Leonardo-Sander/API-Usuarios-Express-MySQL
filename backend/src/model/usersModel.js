import { pool } from "../databases/mysqlDb.js";

export async function Get(req, res) {
    try {
        const [results] = await pool.execute('SELECT id, username FROM users');
        
        res.status(200).json(results);
    } catch (err) {
        console.error("Erro na consulta:", err);
        res.status(500).json({ error: "Erro interno no servidor" });
    }
};

