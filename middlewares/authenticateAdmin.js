import jwt from "jsonwebtoken";

const authenticateAdmin = (req, res, next) => {
  const token =
    req.cookies.admin_token ||
    req.header("Authorization")?.replace("Bearer ", "");
  if (!token)
    return res.status(401).json({ error: "No token, authorization denied" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") throw new Error();
    req.admin = { adminId: decoded.adminId };
    next();
  } catch {
    res.status(401).json({ error: "Token is not valid" });
  }
};

export default authenticateAdmin;
