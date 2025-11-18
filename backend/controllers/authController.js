const catchAsyncErrors = require('../middlewares/catchAsyncError')
const User = require('../models/userModel')
const sendEmail = require('../routes/email')
const ErrorHandler = require('../utils/errorHandler')
const sendToken = require('../utils/jwt')
const crypto = require('crypto')

// Create User - /api/v1/register
exports.registerUser = catchAsyncErrors(async (req, res, next) => {
  const { name, email, password } = req.body

  let avatar;
  if (req.file) {
    avatar = `${process.env.BACKEND_URL}/uploads/user/${req.file.originalname}`
  }

  const user = await User.create({ name, email, password, avatar })
  sendToken(user, 201, res)
})

// Login - /api/v1/login
exports.loginUser = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return next(new ErrorHandler('Please enter email and password', 400))
  }

  const user = await User.findOne({ email }).select('+password')

  if (!user) {
    return next(new ErrorHandler('Invalid email or password', 401))
  }

  if (!(await user.isValidPassword(password))) {
    return next(new ErrorHandler('Invalid email or password', 401))
  }

  sendToken(user, 201, res)
})

// Logout - /api/v1/logout
exports.logoutUser = catchAsyncErrors(async (req, res, next) => {
  res
    .cookie('token', null, {
      expires: new Date(Date.now()),
      httpOnly: true,
    })
    .status(200)
    .json({
      success: true,
      message: 'Logged out successfully',
    })
})

// Forgot password - /api/v1/password/forgot
exports.forgotPassword = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email })

  if (!user) {
    return next(new ErrorHandler('User not found', 404))
  }

  const resetToken = user.getResetToken()
  await user.save({ validateBeforeSave: false })

  const resetUrl = `${req.protocol}://${req.get(
    'host',
  )}/api/v1/password/reset/${resetToken}`

  const message = `Your password reset token is :- \n\n ${resetUrl} \n\n If you have not requested this email then please ignore it.`

  try {
    sendEmail({
      email: user.email,
      subject: `vinocart Password Recovery`,
      message,
    })
    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} successfully`,
    })
  } catch (error) {
    user.resetPasswordToken = undefined
    user.resetPasswordExpire = undefined
    await user.save({ validateBeforeSave: false })
    return next(new ErrorHandler(error.message, 500))
  }
})

// Reset Passowrd - /api/v1/passowrd/reset/:token
exports.resetPassword = catchAsyncErrors(async (req, res, next) => {
  const resetPasswordToken = crypto
    .createHash('sha256')
    .update(req.params.token)
    .digest('hex')

  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  })

  if (!user) {
    return next(
      new ErrorHandler(
        'Password reset token is invalid or has been expired',
        400,
      ),
    )
  }

  if (req.body.password !== req.body.confirmPassword) {
    return next(new ErrorHandler('Password does not match', 400))
  }
  user.password = req.body.password
  user.resetPasswordToken = undefined
  user.resetPasswordExpire = undefined
  await user.save({ validateBeforeSave: false })

  sendToken(user, 201, res)
})

// Get user profile - /api/v1/myprofile
exports.getUserProfile = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.user.id)
  res.status(200).json({
    success: true,
    user,
  })
})

// User change password - /api/v1/password/change
exports.changePassword = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.user.id).select(`+password`)

  // check old password
  if (!(await user.isValidPassword(req.body.oldPassword))) {
    return next(new ErrorHandler('Old password is incorrect', 401))
  }

  // assigning new passowrd
  user.password = req.body.password
  await user.save()
  res.status(200).json({
    success: true,
  })
})

//  Update profile - /api/v1/update
exports.updateProfile = catchAsyncErrors(async (req, res, next) => {
  let newUserData = {
    name: req.body.name,
    email: req.body.email,
  }

  let avatar;
  if (req.file) {
    avatar = `${process.env.BACKEND_URL}/uploads/user/${req.file.originalname}`
    newUserData = { ...newUserData, avatar }
  }

  const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
    new: true,
    runValidators: true,
  })

  res.status(200).json({
    success: true,
    user,
  })
})

// Admin: Get all users
exports.getAllUsers = catchAsyncErrors(async (req, res, next) => {
  const users = await User.find()
  res.status(200).json({
    success: true,
    users,
  })
})

// Admin: Get specific user
exports.getUser = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.params.id)
  if (!user) {
    return next(
      new ErrorHandler(`User not found with this id ${req.params.id}`, 400)
    )
  }
  res.status(200).json({
    success: true,
    user,
  })
})

// Admin: Update user
exports.updateUser = catchAsyncErrors(async (req, res, next) => {
  const newUser = {
    name: req.body.name,
    email: req.body.email,
    role: req.body.role,
  }

  const user = await User.findByIdAndUpdate(req.params.id, newUser, {
    new: true,
    runValidators: true,
  })

  res.status(200).json({
    success: true,
    user,
  })
})

// Admin: Delete user
exports.deleteUser = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return next(
      new ErrorHandler(`User not found with this id ${req.params.id}`, 400),
    )
  }
  await user.deleteOne()
  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
  })
})
