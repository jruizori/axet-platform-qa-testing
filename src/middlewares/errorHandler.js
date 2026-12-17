function errorHandler(error) {
  return { status: 400, body: { error: error.message } };
}
module.exports = errorHandler;
