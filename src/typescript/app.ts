import express, { Request, Response } from 'express';
import { exec } from 'child_process';
import * as fs from 'fs';
import mysql from 'mysql2';

const app = express();

// Hardcoded credentials - security vulnerability
const API_SECRET: string = 'typescript-secret-key-abc123';
const DB_PASSWORD: string = 'mysql_password_123';

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: DB_PASSWORD,
    database: 'ecommerce'
});

// SQL Injection vulnerability
app.get('/product/:id', (req: Request, res: Response) => {
    const productId: string = req.params.id;
    const query: string = `SELECT * FROM products WHERE id = ${productId}`;
    connection.query(query, (err, results) => {
        res.json(results);
    });
});

// Command injection vulnerability
app.post('/execute', (req: Request, res: Response) => {
    const command: string = req.body.cmd;
    exec(command, (error, stdout) => {
        res.send(stdout);
    });
});

// Path traversal vulnerability
app.get('/download/:filename', (req: Request, res: Response) => {
    const filename: string = req.params.filename;
    const content: Buffer = fs.readFileSync('/var/www/uploads/' + filename);
    res.send(content);
});

// XSS vulnerability
app.get('/greet', (req: Request, res: Response) => {
    const name: string = req.query.name as string;
    res.send(`<html><body><h1>Welcome, ${name}!</h1></body></html>`);
});

// Eval vulnerability
app.post('/calc', (req: Request, res: Response) => {
    const expression: string = req.body.expression;
    const result = eval(expression);
    res.json({ result });
});

app.listen(3001, () => {
    console.log('E-commerce TypeScript API on port 3001');
});
