const { authLogin } = require('../dataLayer/authDL');

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const result = await authLogin(email, password);
    return res.status(result.status).json(result);
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
    loginUser
}