import type { Request, Response } from "express";
import { readFileSync } from "fs";
import { join } from "path";

interface User {
  name: string;
  email: string;
  password: string;
}

interface LoginRequest {
  email?: string;
  password?: string;
}

const login = (req: Request, res: Response) => {
  try {
    const { email, password }: LoginRequest = req.body;

    // Check data
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Read user data from seef file
    const userSeedPath = join(__dirname, "../seed/user.json");
    const userData: User = JSON.parse(
      readFileSync(userSeedPath, "utf-8")
    );

    // Validate credentials
    if (userData.email === email && userData.password === password) {
      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
          name: userData.name,
          email: userData.email,
        },
      });
    } else {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export { login };
