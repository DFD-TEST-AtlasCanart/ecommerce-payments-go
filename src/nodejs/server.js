const express = require('express');
const mysql = require('mysql');
const { exec } = require('child_process');
const fs = require('fs');

const app = express();

// Hardcoded credentials - security vulnerability
const API_SECRET = 'super-secret-api-key-12345';
const DB_PASSWORD = 'root123';

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: DB_PASSWORD,
    database: 'ecommerce'
});

// SQL Injection vulnerability
app.get('/product/:id', (req, res) => {
    const productId = req.params.id;
    const query = `SELECT * FROM products WHERE id = ${productId}`;
    connection.query(query, (err, results) => {
        res.json(results);
    });
});

// Command injection vulnerability
app.post('/process', (req, res) => {
    const userInput = req.body.command;
    exec(userInput, (error, stdout) => {
        res.send(stdout);
    });
});

// Path traversal vulnerability
app.get('/file/:name', (req, res) => {
    const filename = req.params.name;
    const content = fs.readFileSync('/var/www/files/' + filename);
    res.send(content);
});

// XSS vulnerability
app.get('/search', (req, res) => {
    const query = req.query.q;
    res.send(`<html><body>Results for: ${query}</body></html>`);
});

// Eval vulnerability
app.post('/calculate', (req, res) => {
    const expression = req.body.expr;
    const result = eval(expression);
    res.json({ result });
});

app.listen(3000, () => {
    console.log('E-commerce API running on port 3000');
});
