const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    let user = await User.findOne({ email });

    if (user) {
      return res
        .status(400)
        .json({
          message: "User already exists",
        });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    user = await User.create({
      name,
      email,
      password:
        hashedPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET ||
        "secret"
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.log(err);

    res
      .status(500)
      .json({
        message:
          err.message,
      });
  }
};

// LOGIN

exports.login = async (
  req,
  res
) => {
  const {
    email,
    password,
  } = req.body;

  console.log(
    "========== LOGIN =========="
  );

  console.log(
    "Email:",
    email
  );

  try {
    const user =
      await User.findOne({
        email,
      });

    console.log(
      "User:",
      user
    );

    if (!user) {
      return res
        .status(400)
        .json({
          message:
            "Invalid credentials",
        });
    }

    const ok =
      await bcrypt.compare(
        password,
        user.password
      );

    console.log(
      "Password Match:",
      ok
    );

    if (!ok) {
      return res
        .status(400)
        .json({
          message:
            "Invalid credentials",
        });
    }

    const token =
      jwt.sign(
        {
          id: user._id,
        },
        process.env
          .JWT_SECRET ||
          "secret"
      );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email:
          user.email,
      },
    });
  } catch (err) {
    console.log(err);

    res
      .status(500)
      .json({
        message:
          err.message,
      });
  }
};

// CURRENT USER

exports.me = async (
  req,
  res
) => {
  res.json(req.user);
};