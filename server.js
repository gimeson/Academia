// autor: Emerson da Silva Oliveira
require("dotenv").config();

const express = require("express");
const sql = require("mssql");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER || "localhost\\SQLEXPRESS",
    database: process.env.DB_NAME || "AcademiaDB",
    options: {
        encrypt: false,
        trustServerCertificate: true
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

let poolPromise;

function conectarBanco() {
    if (!poolPromise) {
        poolPromise = sql.connect(dbConfig).catch((erro) => {
            poolPromise = null;
            throw erro;
        });
    }
    return poolPromise;
}

// Incluir: grava os dados recebidos na tabela Alunos.
app.post("/api/alunos", async (req, res) => {
    try {
        const { nome, idade, peso, altura, objetivo } = req.body;
        const pool = await conectarBanco();

        await pool.request()
            .input("Nome", sql.NVarChar(150), nome ?? null)
            .input("Idade", sql.Int, idade === "" || idade == null ? null : parseInt(idade, 10))
            .input("Peso", sql.Float, peso === "" || peso == null ? null : parseFloat(peso))
            .input("Altura", sql.Float, altura === "" || altura == null ? null : parseFloat(altura))
            .input("Objetivo", sql.NVarChar(200), objetivo ?? null)
            .query(`
                INSERT INTO dbo.Alunos (Nome, Idade, Peso, Altura, Objetivo)
                VALUES (@Nome, @Idade, @Peso, @Altura, @Objetivo)
            `);

        res.status(201).json({ mensagem: "Aluno incluído no banco de dados." });
    } catch (erro) {
        console.error("Erro ao incluir aluno:", erro.message);
        res.status(500).json({
            mensagem: "Não foi possível incluir. Confira a conexão com o SQL Server.",
            detalhe: erro.message
        });
    }
});

// Rota extra para consultar os registros gravados no banco.
app.get("/api/alunos", async (req, res) => {
    try {
        const pool = await conectarBanco();
        const resultado = await pool.request().query(`
            SELECT Id, Nome, Idade, Peso, Altura, Objetivo, DataCadastro
            FROM dbo.Alunos
            ORDER BY Id DESC
        `);
        res.json(resultado.recordset);
    } catch (erro) {
        console.error("Erro ao consultar alunos:", erro.message);
        res.status(500).json({ mensagem: "Erro ao consultar o banco de dados.", detalhe: erro.message });
    }
});

app.listen(PORT, () => {
    console.log(`Sistema Academia em funcionamento: http://localhost:${PORT}`);
});
