function requestLogger(request) {
  return { method: request.method, path: request.path, traceId: 'qa-trace-ficticio' };
}
module.exports = requestLogger;
