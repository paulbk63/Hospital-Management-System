const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createSearchRegex = (value) => (
    new RegExp(escapeRegex(value.trim()), "i")
);

module.exports = { createSearchRegex };
