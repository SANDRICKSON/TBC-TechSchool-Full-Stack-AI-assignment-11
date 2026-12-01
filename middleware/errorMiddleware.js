/**
 * 404 Not Found Middleware (არარსებული მისამართების დამუშავება)
 */
const notFound = (req, res, next) => {
  res.status(404).json({
    status: 404,
    message: 'მოთხოვნილი მისამართი არ არსებობს (Endpoint not found)'
  });
};

/**
 * General Error Handling Middleware (გლობალური შეცდომების დამუშავება)
 */
const errorHandler = (err, req, res, next) => {
  console.error('სერვერის შეცდომა:', err.message);

  // არასწორი MongoDB ObjectId ფორმატი
  if (err.name === 'CastError') {
    return res.status(400).json({
      status: 400,
      message: 'არასწორი MongoDB ID ფორმატი.'
    });
  }

  // Mongoose-ის ვალიდაციის შეცდომები
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      status: 400,
      message: messages.join(' ')
    });
  }

  // MongoDB უნიკალური ველის (Duplicate Key) შეცდომა (მაგ: email უკვე არსებობს)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'ველი';
    return res.status(409).json({
      status: 409,
      message: `მითითებული ${field} უკვე გამოყენებულია სხვა ჩანაწერში.`
    });
  }

  // არასწორი JSON სინტაქსი Request Body-ში
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      status: 400,
      message: 'არასწორი JSON ფორმატი მოთხოვნის ტანში (Request Body).'
    });
  }

  res.status(err.status || 500).json({
    status: err.status || 500,
    message: err.message || 'სერვერის შიდა შეცდომა (Internal Server Error)'
  });
};

module.exports = {
  notFound,
  errorHandler
};
