const mongoose = require('mongoose');

/**
 * MongoDB Atlas-თან დაკავშირების ფუნქცია
 */
const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI ცვლადი არ არის მითითებული .env ფაილში.');
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB წარმატებით დაუკავშირდა: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB-სთან დაკავშირების შეცდომა: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
