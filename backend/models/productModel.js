const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please Enter Product Name'],
    trim: true,
    maxlength: [100, 'Product Name cannot exceed 100 characters'],
  },
  price: {
    type: Number,
    default: 0.0,
  },
  description: {
    type: String,
    required: [true, 'Please Enter Product Description'],
  },
  ratings: {
    type: Number,
    default: 0,
  },
  images: [
    {
      Image: {
        type: String,
        required: true,
      },
    },
  ],
  category: {
    type: String,
    required: [true, 'Please Enter Product Category'],
    enum: {
      values: [
        'Electronics',
        'Mobile Phones',
        'Laptops',
        'Accessories',
        'Headphones',
        'Food',
        'Books',
        'Clothes/Shoes',
        'Beauty/Health',
        'Sports',
        'Outdoor',
        'Home',
      ],
      message: 'Please select correct category',
    },
  },
  seller: {
    type: String,
    required: [true, 'Please Enter Product Seller'],
  },
  stock: {
    type: Number,
    required: [true, 'Please Enter Product Stock'],
    maxLength: [20, 'Stock cannot exceed 20'],
    default: 1,
  },
  numberOfReviews: {
    type: Number,
    default: 0,
  },
  reviews: [
    {
     user: mongoose.Schema.Types.ObjectId,
      rating: {
        type: Number,
        required: true,
      },
      comment: {
        type: String,
        required: true,
      },
    },
  ],
  user:{
    type: mongoose.Schema.Types.ObjectId,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

let schema = mongoose.model('Product', productSchema);
module.exports = schema;
