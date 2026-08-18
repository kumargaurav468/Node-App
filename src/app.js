const express = require("express");
const app = express();
const PORT = 4000;

app.use(express.json());

const users = [];

app.post("/signup", (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).send("All fields are required");
    }
    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      return res.status(400).send("User already exists");
    }
    const user = {
      id: users.length + 1,
      name,
      email,
      password,
    };
    users.push(user);
    return res.status(201).send("Sign Up successful");
  } catch (error) {
    return res.status(500).send("Internal Sever Error");
  }
});

app.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send("All fields are required");
    }
    const user = users.find((user) => user.email === email);
    if (!user || password !== user.password) {
      return res.status(401).send("Invalid Credentials");
    }
    return res.status(200).send("Login Successful");
  } catch (error) {
    return res.status(500).send("Internal Sever Error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
