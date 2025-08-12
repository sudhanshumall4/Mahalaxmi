const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: 
  { type: Number, 
    required: true
 },
  sku: 
  { type: String, 
    unique: true 
},
  quantity: 
  { type: Number,
     required: true
     },
  price: 
  { type: Number, 
    required: true 
},
  category: 
  { type: String
   },
}, 
{ timestamps: true });

module.exports = mongoose.model('Product', productSchema);
