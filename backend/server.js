const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const asignaturaRoutes = require('./routes/asignaturaRoutes');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// Pasar la instancia de io a la aplicación
app.set('io', io);

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api', asignaturaRoutes);

// Configuración de Socket.io para actualizaciones en tiempo real
io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});