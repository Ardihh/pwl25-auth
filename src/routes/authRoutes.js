import express from "express";
import { register, login, refreshToken, logout } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/token", refreshToken);
router.delete("/logout", logout);

// contoh route yang butuh autentikasi
router.get("/profile", authenticateToken, (req, res) => {
  res.json({ message: "Welcome, " + req.user.username });
});

export default router;
