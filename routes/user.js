import express from "express";

import {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
} from "../controllers/user.js";

const router = express.Router();

// Create User
router.post("/", createUser);

// Get All Users
router.get("/", getAllUsers);

// Get Single User
router.get("/:id", getSingleUser);

// Update User
router.put("/:id", updateUser);

// Delete User
router.delete("/:id", deleteUser);

export default router;
