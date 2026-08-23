const bcrypt = require("bcryptjs");
const { User } = require("../models");
const generateToken = require("../utils/generateToken");


// ========================================
// LOGIN
// ========================================

const login = async (req, res) => {
  try {
    const { username, password } = req.body;


    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }


    // Find user
    const user = await User.findOne({
      where: {
        username,
      },
    });


    // User doesn't exist
    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password.",
      });
    }


    // Compare password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );


    // Password incorrect
    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username or password.",
      });
    }


    // Generate JWT
    const token = generateToken(user.id, user.role);


    // Successful login
    return res.status(200).json({
      message: "Login successful.",

      token,

      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });

  } catch (error) {

    console.error(
      "Login error:",
      error
    );

    return res.status(500).json({
      message: "Unable to process login.",
    });
  }
};



// ========================================
// REGISTER
// ========================================

const register = async (req, res) => {
  try {
    const {
      username,
      password,
    } = req.body;


    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        message:
          "Username and password are required.",
      });
    }


    // Check existing user
    const existingUser = await User.findOne({
      where: {
        username,
      },
    });


    if (existingUser) {
      return res.status(409).json({
        message: "Username already exists.",
      });
    }


    // Hash password
    const hashedPassword =
      await bcrypt.hash(password, 10);


    // Create user
    const user = await User.create({
      username,
      password: hashedPassword,

      // Every newly registered account
      // is a client by default
      role: "client",
    });


    // Return user
    return res.status(201).json({
      message:
        "User registered successfully.",

      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });

  } catch (error) {

    console.error(
      "Registration error:",
      error
    );

    return res.status(500).json({
      message: "Unable to register user.",
    });
  }
};



module.exports = {
  login,
  register,
};