require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const projectsRoutes = require('./routes/projectsRoutes');
const tasksRoutes = require('./routes/tasksRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Body parser middleware (JSON მოთხოვნების დასამუშავებლად)
app.use(express.json());

// CORS headers (ხელს უწყობს Frontend-თან და გარე კლიენტებთან შეუფერხებელ კავშირს)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Root endpoint - API-ის ინფორმაცია და ხელმისაწვდომი რესურსები
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Sandro Katamadze MongoDB & Mongoose CRUD REST API',
    resources: {
      users: {
        base: '/api/users',
        alias: '/api/user',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        single: '/api/users/:id'
      },
      projects: {
        base: '/api/projects',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        single: '/api/projects/:id'
      },
      tasks: {
        base: '/api/tasks',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        single: '/api/tasks/:id'
      }
    }
  });
});

// Routes-ის ინტეგრაცია
app.use('/api/users', userRoutes);
app.use('/api/user', userRoutes); // შენარჩუნებულია წინა დავალების მხოლობითი ფორმაც
app.use('/api/projects', projectsRoutes);
app.use('/api/tasks', tasksRoutes);

// 404 Not Found და General Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// მონაცემთა ბაზასთან დაკავშირება და სერვერის გაშვება
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`სერვერი წარმატებით გაეშვა პორტზე http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
