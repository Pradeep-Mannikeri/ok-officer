import { UnAuthenticationError } from "../errors/errorhandler.js";
import { verifyJWT } from "../utils/tokenUtils.js";

const authenticateUser = (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    throw new UnAuthenticationError("authentication invalid");
  }
  try {
    const { userId, userName } = verifyJWT(token);
    req.user = { userId, userName };
    next();
  } catch (err) {
    throw new UnAuthenticationError("authentication invalid");
  }
};

export default authenticateUser;
