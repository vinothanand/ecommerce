const express = require("express");
const app = express();
const errorMiddleware = require("./middlewares/error");
const cookieParser = require("cookie-parser");
const path = require("path");

app.use(express.json());
app.use(cookieParser());
app.use('uploads', express.static(path.join(__dirname,'uploads')));

app.use((req, res, next) => {
    if (req.headers.cookie && req.headers.cookie.length > 4096) {
      return res.status(431).send('Too many or too large cookies');
    }
    next();
  });

const products = require("./routes/product");
const auth = require("./routes/auth");
const order = require("./routes/order");

app.use("/api/v1/", products);
app.use("/api/v1/", auth);
app.use("/api/v1/", order);

app.use(errorMiddleware);


module.exports = app;