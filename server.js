const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes'); // ✅ correct path

const app = express();

app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
const PORT = process.env.PORT || 5000;
mongoose.connect('mongodb://127.0.0.1:27017/yourdbname')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
