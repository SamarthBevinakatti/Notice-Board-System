const jwt = require("jsonwebtoken");

const authmiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
        return res.status(203).json({ message: "no token" });
    }
     

    const decoded = jwt.verify(token, "gfdsdghjhgfds");
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: "invalid token" });
  }
};

module.exports = authmiddleware;
