import bcrypt from "bcryptjs";

export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);
  return hashPassword;
}

export async function comparePassword(password, hashPassword) {
  const passwordRight = await bcrypt.compare(password, hashPassword);
  return passwordRight;
}
