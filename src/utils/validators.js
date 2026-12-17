function isPositiveInteger(value) { return Number.isInteger(value) && value > 0; }
function validateRequired(value, field) { if (!value) throw new Error(`${field} es obligatorio`); }
module.exports = { isPositiveInteger, validateRequired };
