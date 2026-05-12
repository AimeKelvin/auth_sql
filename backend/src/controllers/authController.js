import bcrypt from "bcryptjs";
import db from "../config/db.js";

export function register(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (Username, Password) VALUES (?, ?)",
    [username, hashedPassword],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({ message: "Username already exists" });
        }
        return res.status(500).json({ message: "Failed to register user", error: err.message });
      }

      req.session.user = {
        UserId: result.insertId,
        Username: username
      };

      return res.status(201).json({
        message: "Registered successfully",
        user: req.session.user
      });
    }
  );
}

export function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  db.query(
    "SELECT * FROM users WHERE Username = ? LIMIT 1",
    [username],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: "Failed to login", error: err.message });
      }

      if (rows.length === 0) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      const user = rows[0];
      const passwordIsValid = bcrypt.compareSync(password, user.Password);

      if (!passwordIsValid) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      req.session.user = {
        UserId: user.UserId,
        Username: user.Username
      };

      return res.status(200).json({
        message: "Logged in successfully",
        user: req.session.user
      });
    }
  );
}

export function me(req, res) {
  if (!req.session.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  return res.status(200).json({ user: req.session.user });
}

export function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to logout" });
    }

    res.clearCookie("auth_template_sid");
    return res.status(200).json({ message: "Logged out successfully" });
  });
}
