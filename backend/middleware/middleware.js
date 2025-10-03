import jwt from "jsonwebtoken";

// Middleware to authenticate and authorize by roles
export const authMiddleware = (allowedRoles = []) => {
  return async (req, res, next) => {
    try {
      const token = req.cookies.BMSToken;

      if (!token) {
        return res.status(401).json({ message: "No Token Found" });
      }

      // Verify JWT
      const decoded = jwt.verify(token, process.env.JWT_TOKEN);
      req.user = decoded; // attach decoded payload to request

      // Check if user role is allowed
      if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
        return res
          .status(403)
          .json({ message: "Access Denied: Insufficient Permissions" });
      }

      next(); // user authenticated & authorized
    } catch (error) {
      console.error("Auth Middleware Error:", error);
      return res.status(401).json({ message: "Token Invalid or Expired" });
    }
  };
};
