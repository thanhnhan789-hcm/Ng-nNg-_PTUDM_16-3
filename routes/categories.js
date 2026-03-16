// JavaScript (Node.js, Express)

const express = require('express');
const app = express();
app.use(express.json());

// Mock database
const reservations = [];
let reservationId = 1;

// Middleware giả lập user đăng nhập
app.use((req, res, next) => {
    req.user = { id: 1 }; // giả lập user id = 1
    next();
});

// Get all reservations for user
app.get('/reservations/', (req, res) => {
    const userReservations = reservations.filter(r => r.userId === req.user.id);
    res.json(userReservations);
});

// Get one reservation by ID
app.get('/reservations/:id', (req, res) => {
    const reservation = reservations.find(r => r.userId === req.user.id && r.id == req.params.id);
    if (!reservation) return res.status(404).json({ error: 'Not found' });
    res.json(reservation);
});

// Reserve a cart
app.post('/reserveACart/', (req, res) => {
    const { cartId } = req.body;
    const newReservation = { id: reservationId++, userId: req.user.id, cartId, items: [], status: 'reserved' };
    reservations.push(newReservation);
    res.json(newReservation);
});

// Reserve items
app.post('/reserveItems/', (req, res) => {
    const { items } = req.body; // [{productId, quantity}]
    const newReservation = { id: reservationId++, userId: req.user.id, cartId: null, items, status: 'reserved' };
    reservations.push(newReservation);
    res.json(newReservation);
});

// Cancel reservation (transaction giả lập)
app.post('/cancelReserve/:id', (req, res) => {
    // Giả lập transaction
    const reservation = reservations.find(r => r.id == req.params.id && r.userId === req.user.id);
    if (!reservation) return res.status(404).json({ error: 'Not found' });
    reservation.status = 'cancelled';
    res.json({ success: true, reservation });
});

// Khởi động server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});var express = require('express');
var router = express.Router();

/* GET users listing. */
//localhost:3000/users
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/:id', function(req, res, next) {
  res.send('respond with a resource');
});
module.exports = router;
