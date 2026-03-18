// const express = require("express");
import express from "express";
import mysql from "mysql2/promise";


const Port = 3500
const app = express()

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    port: 3306,
    database:  "api_database"
})

console.log(pool.status);

app.use( express.json() );

app.get("/users", async (req, res) => {
    try {
        const [results] = await pool.execute('SELECT id, username FROM users');
        
        res.status(200).json(results);
    } catch (err) {
        console.error("Erro na consulta:", err);
        res.status(403).json({ error: "Erro interno no servidor" });
    }
});

app.get("/test", (req, res) => {
    res.status(200).json({"message": "Servidor OK"})
})

app.listen( Port, () => {
    console.log(`Servidor rodando na porta: ${Port} CTRL+C pausa o sistema.`)
})