export function loggerMiddleware(req, res, next) {
  const timestamp = new Date().toISOString();
  const { method, url } = req;

  console.log(`[${timestamp}] ${method} ${url}`);

  // Capture response time
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    console.log(`[${timestamp}] ${method} ${url} - ${statusCode} (${duration}ms)`);
  });

  next();
}

export default loggerMiddleware;
