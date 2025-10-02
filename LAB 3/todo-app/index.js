const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/database');
const app = express();
const PORT = 3000;

connectDB()
  .then(() => {
    console.log('MongoDB connection established');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan('dev'));
app.use(express.static('public'));


const userRoutes = require('./routes/users');
const todoRoutes = require('./routes/todos');
app.use('/users', userRoutes);
app.use('/todos', todoRoutes);


app.get('/', (req, res) => {
  res.send("Welcome to the Todo App API");
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal Server Error',
    }
  });
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});