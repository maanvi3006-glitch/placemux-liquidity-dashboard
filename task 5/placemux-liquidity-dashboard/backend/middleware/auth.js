export function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    // Verify token logic here
    // For now, just pass through
    req.user = { id: 'user123' };
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

export default authMiddleware;
