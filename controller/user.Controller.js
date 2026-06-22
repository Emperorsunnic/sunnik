const User = require("../model.js/user.Model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER


exports.register = async (req, res) => {
  try {
    const {
      email,
      userName,
      address,
      phoneNumber,
      age,
      gender,
      country,
      password,
    } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // 3. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create the user
    const user = await User.create({
      email,
      userName,
      address,
      phoneNumber,
      age,
      gender,
      country,
      password: hashedPassword,
    });

    // 5. Send successful response
    res.status(201).json({
      success: true,
      message: "Registration Successful",
      user,
    });
  } catch (error) {
     res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid password or Email",
      });
    }

    // 1. Fixed typo here from 'isMarch' to 'isMatch'
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password or Email",
      });
    }

    // 3. Fixed 'user_id' reference error to 'user._id'
    let token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      process.env.JWT,
      {
        expiresIn: "1hr",
      },
    );

    res.status(200).json({
      // Changed 201 to standard 200 OK for logins
      success: true,
      message: "Login Successful",
      token,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
  //get all users//
  exports.getAllUsers = async (req,res,) => {
    try {
const users = await User.find().select("-password");
      
      res.status(201).json({
        success: true,
        message: "users retrieved  successful",
        count: users.length,
        users,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

// get user by id

exports.getAllUsersbyId = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if(!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success:"true",
      message: "retrieved successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
    
  }
};


//delete user

exports.deleteUser = async (req, res) => {
  try {
    const deleteUser = await User.findByIdAndDelete(req.params.id);
    if(!deleteUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message:error.message
    });
    
  }
};

//update user

exports.updateUser = async (req, res) => {
  try {
    const{ password, ...otherData } = req .body;
    let updateData = { ...otherData };
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password = hashedPassword;
    }
    const user = await User.findByIdAndUpdate(req.params.id,updateData, {
      new:true,
    }).select("-password");
    if (!user) {
      return res.status(404).json({
        success:false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success:false,
      message: error.message,
    });
  }
};

