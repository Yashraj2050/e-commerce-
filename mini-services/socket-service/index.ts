import { createServer } from 'http';
import { Server } from 'socket.io';

const PORT = 3001;

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

console.log(`Socket.io server running on port ${PORT}`);

// Store connected users and their rooms
const userRooms = new Map<string, Set<string>>();

// Middleware to authenticate socket connections
io.use((socket, next) => {
  const token = socket.handshake.auth.token;

  if (!token) {
    // For demo purposes, allow connections without token
    // In production, verify JWT token here
    console.log('Socket connected without authentication (demo mode)');
    return next();
  }

  // Verify JWT token here in production
  // const decoded = verifyToken(token);
  // if (!decoded) {
  //   return next(new Error('Authentication error'));
  // }

  next();
});

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Join a room (for user-specific or product-specific updates)
  socket.on('joinRoom', ({ room }) => {
    socket.join(room);
    console.log(`Socket ${socket.id} joined room: ${room}`);

    // Track user rooms
    if (!userRooms.has(socket.id)) {
      userRooms.set(socket.id, new Set());
    }
    userRooms.get(socket.id)!.add(room);
  });

  // Leave a room
  socket.on('leaveRoom', ({ room }) => {
    socket.leave(room);
    console.log(`Socket ${socket.id} left room: ${room}`);

    // Remove from user's room list
    if (userRooms.has(socket.id)) {
      userRooms.get(socket.id)!.delete(room);
    }
  });

  // Cart change event (sync cart across multiple tabs/devices)
  socket.on('cartChange', ({ userId, cartData }) => {
    console.log(`Cart change for user ${userId}:`, cartData);

    // Emit to all sockets for this user (different tabs/devices)
    io.to(`user:${userId}`).emit('cartUpdate', cartData);
  });

  // Inventory update event (admin only - emit to all users)
  socket.on('inventoryUpdate', ({ productId, newStock }) => {
    console.log(`Inventory update: Product ${productId} stock: ${newStock}`);

    // Broadcast to all connected clients
    io.emit('inventoryUpdate', {
      productId,
      newStock,
      timestamp: new Date().toISOString(),
    });
  });

  // Order status update event (emit to specific user)
  socket.on('orderUpdate', ({ userId, orderId, status }) => {
    console.log(`Order update for user ${userId}, order ${orderId}: ${status}`);

    // Emit to user's room
    io.to(`user:${userId}`).emit('orderUpdate', {
      orderId,
      status,
      timestamp: new Date().toISOString(),
    });
  });

  // Product listing update (emit to product page viewers)
  socket.on('productUpdate', ({ productId, productData }) => {
    console.log(`Product update: ${productId}`);

    // Emit to everyone viewing this product
    io.to(`product:${productId}`).emit('productUpdate', productData);
  });

  // Disconnection
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);

    // Remove user from all rooms
    if (userRooms.has(socket.id)) {
      const rooms = userRooms.get(socket.id)!;
      rooms.forEach((room) => {
        socket.leave(room);
      });
      userRooms.delete(socket.id);
    }
  });
});

httpServer.listen(PORT, () => {
  console.log(`Socket.io server listening on port ${PORT}`);
});
