/* Short way to write one concept: part, title, question, definition, simple words, when to use, example, be careful, remember, extras */
module.exports = (p, t, q, def, simple, use, ex, careful, rem, more = {}) => ({ p, t, ...(q ? { q } : {}), def, simple, use, ex, careful, rem, ...more });
