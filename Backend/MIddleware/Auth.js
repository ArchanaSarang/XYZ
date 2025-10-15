require("dotenv").config();
const JWT = require("jsonwebtoken");

function Auth(req, res, next) {
  // const authorizationData = req.headers;
  // const TokeArray = authorizationData.authorization;
  // const Array = TokeArray.split(" ")
  // console.log(Array[1])
  const token = req.headers.authorization.split(" ")[1];
  const data = JWT.verify(token, process.env.JWT_SECRET);
  if (!data) {
    return res.status(400).json({
      message: "pls go back",
    });
  }
  console.log(data);
  next();
}

module.exports = Auth;
