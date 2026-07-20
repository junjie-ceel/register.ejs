const express = require('express');
const path = require('path');

const app = express();

// Configure EJS view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse incoming HTML form data
app.use(express.urlencoded({ extended: true }));

// In-memory array to store registered users
const users = [];

// ----------------- REGISTRATION ROUTES ----------------- //

// Render Registration Page
app.get('/register', (req, res) => {
  res.render('register', { error: null, success: null });
});

// Handle User Registration Form Submission
app.post('/register', (req, res) => {
  const { username, email, password, role } = req.body;

  // Check if username or email is already taken
  const existingUser = users.find((u) => u.email === email || u.username === username);
  if (existingUser) {
    return res.render('register', { 
      error: 'Username or email already taken.', 
      success: null 
    });
  }

  // Save new user object to memory
  const newUser = {
    id: Date.now().toString(),
    username,
    email,
    password, // Stored directly (no external hashing library used)
    role: role || 'gamer'
  };

  users.push(newUser);
  console.log('Registered Users:', users);

  // Render registration page with success message
  res.render('register', { 
    error: null, 
    success: `Account created successfully for ${username} (${newUser.role})!` 
  });
});

// Start Server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000/register');
});