// index.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import httpStatus from 'http-status-codes';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import router from './routes.js';
import handleError from './exceptions/handler.exception.js';
import path from 'path';
import fs from 'fs';
import nodemailer from 'nodemailer';

dotenv.config();

const app  = express();
const port = process.env.PORT || 3000;

// Middleware
app.disable('x-powered-by');
app.use(cors({ origin: "http://localhost:5173", methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTION', credentials: true }));
app.use(bodyParser.json({ limit: '50mb', type: ['application/json', 'application/vnd.api+json'] }));
app.use(bodyParser.urlencoded({ limit: '50mb', parameterLimit: 50000, extended: true }));
app.use(bodyParser.raw({ type: ['application/json', 'application/vnd.api+json'] }));
app.use(bodyParser.text({ type: 'text/html' }));

// HTTP & Socket.IO setup
const server = http.createServer(app);
const io     = new IOServer(server, { cors: { origin: '*' } });

app.use('/api/v1', router);

app.route('/').get((req, res) => {
  return res.json({ message: 'Welcome to the API' });
});

const allowedMime = ['.jpg', '.jpeg', '.png'];

app.use('/file/load/', async (req, res, next) => {
  try {
    const relPath = decodeURIComponent(req.path);
    const ext = path.extname(relPath).toLowerCase();
    console.log('Requested file path:', relPath);
    if (!allowedMime.includes(ext))
      throw new BadRequest('Tipe file tidak bisa diambil');

    const baseDir = path.resolve('uploads');
    const fullPath = path.join(baseDir, relPath.replace(/^\/?uploads\/?/, ''));

    if (!fullPath.startsWith(baseDir)) throw new BadRequest('Denied');
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile())
      throw new NotFound('File tidak ditemukan');

    return res.sendFile(fullPath);
  } catch (err) {
    next(err);
  }
});
app.post('/send-email', async (req, res) => {
  const { to, subject, html} = req.body;

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html
    });

    res.json({ success: true, message: 'Email terkirim', info });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
});

// 404 handler
app.use((req, res) => {
  return res.json({
    errors: {
      status: res.statusCode,
      data: null,
      error: {
        code: httpStatus.StatusCodes.NOT_FOUND,
        message: 'ENDPOINT_NOTFOUND',
      },
    },
  });
});

// Global error handler
app.use(handleError);

// Start server
server.listen(port, () => {
  console.log(`Server berjalan pada port ${port}`);
});

// BigInt JSON parsing
BigInt.prototype.toJSON = function () {
  const int = Number.parseInt(this.toString());
  return int ?? this.toString();
};