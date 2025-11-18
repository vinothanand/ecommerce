const {  mongoose } = require("mongoose");
const Product = require("../models/productModel");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncError");
const ApiFeatures = require("../utils/apiFeatures");

// Get Product - /api/v1/products
exports.getProducts =async (req, res, next) => {
  let resPerPage=4;
 let buildQuery=()=>{
  return new ApiFeatures(Product.find(), req.query).search().filter();
 }

const filteredProductsCount = await buildQuery().query.countDocuments();
const totalProductsCount = await Product.countDocuments();

let productsCount = totalProductsCount;

if (filteredProductsCount !== totalProductsCount) {
  productsCount = filteredProductsCount;
}

 const products= await buildQuery().pagination(resPerPage).query;

    res.status(200).json({
        success: true,
        count:productsCount,
        resPerPage,
        products, 
    })
}

// Create Product - /api/v1/product/new
exports.newProduct =catchAsyncErrors(async (req, res, next) => {
  req.body.user = req.user.id;
  const product = await Product.create(req.body);
  res.status(201).json({
    success: true,
    product
  })
})

// Get single product - /api/v1/product/:id
exports.getSingleProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return next(new ErrorHandler("Product not found", 400));
  }
  res.status(201).json({ success: true, product });
}

// Update Product - /api/v1/product/:id
exports.updateProduct = async (req, res, next) =>{
  let product = await Product.findById(req.params.id);

  if(!product){
    return next(new ErrorHandler("Product not found", 400));
  }
  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(200).json({ success: true, product });
}

// Delete Product - /api/v1/product/:id
exports.deleteProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return next(new ErrorHandler("Product not found", 400));
  }
  await product.deleteOne();
  res.status(200).json({ success: true, message:'Product deleted!' });
}


// Create reviews - /api/v1/review
exports.createProductReview = catchAsyncErrors(async (req, res, next) => {
  const { productId, rating, comment } = req.body;

  const review = {
    user: req.user.id,
    rating,
    comment,
  };

  const product = await Product.findById(productId);
  // Check if review already exists
  const isReviewed = product.reviews.find((rev) =>{
     return rev.user && rev.user.toString() == req.user.id.toString()
  }
  );
  if(isReviewed){
    product.reviews.forEach((rev) => {
      if( rev.user && rev.user.toString() == req.user.id.toString()){
        rev.rating = rating;
        rev.comment = comment;
      }
    })
  }else{ 
    // Cretate new review
    product.reviews.push(review);
    product.numberOfReviews = product.reviews.length;
  }

  // Find the average of the product reviews
  product.ratings = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;
  product.ratings = isNaN(product.ratings) ? 0 : product.ratings;

  await product.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
  });

});

// Get Product Reviews - /api/v1/reviews?id={productId}
exports.getProductReviews = catchAsyncErrors(async (req, res, next) => {
  const product = await Product.findById(req.query.id);
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }
  res.status(200).json({
    success: true,
    reviews: product.reviews,
  });
});

// Delete review - /api/v1/review
exports.deleteReview = catchAsyncErrors(async (req, res, next) => {
  const product = await Product.findById(req.query.productId);
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }
// Filtering the reviews which does not matiching the review id
  const reviews = product.reviews.filter((review) => review._id.toString() !== req.query.id.toString());

  // Update number of reviews
  const numberOfReviews = reviews.length;

  // Finding the average with the filtered reviews
  let ratings = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
  
  ratings = isNaN(ratings) ? 0 : ratings;
  console.log('ratingsratingsratings',ratings);

  product.ratings = ratings;
  product.numberOfReviews = numberOfReviews;

  await Product.findByIdAndUpdate(
    req.query.productId,
    {
      reviews,
      ratings,
      numberOfReviews,
    },
  );    

  res.status(200).json({
    success: true,
  });
});
