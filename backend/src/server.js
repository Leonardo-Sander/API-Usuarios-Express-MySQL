// const express = require("express");
import express from "express";
import {pool} from "./databases/mysqlDb.js";
import userRoutes from "./view/usersRoutes.js"

const Port = 3500
const app = express()
const users = userRoutes


app.use( express.json() );

app.use( users );

app.get("/test", (req, res) => {
    res.status(200).json({"message": "Servidor OK"})
})

app.listen( Port, () => {
    console.log(`Servidor rodando na porta: ${Port} CTRL+C pausa o sistema.`)
})