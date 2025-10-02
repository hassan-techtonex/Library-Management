import jwt from "jsonwebtoken";
export const authMiddleware = async (req, res, next) => {
  const token = req.cookies.BMSToken;
  console.log("TokenMiddleware", token);
  if (!token) {
    return res.status(401).json({ message: "No Token Found" });
  }
  try {
    const verify = jwt.verify(token, process.env.JWT_TOKEN);
    console.log("Verify", verify);
    req.user = verify;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token Incorrect", details: error });
  }
};
