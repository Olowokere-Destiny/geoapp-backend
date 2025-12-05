import { type Request, type Response, Router } from "express";
import { login } from "../controllers/login.controller";

const router = Router();

router.post("/api/login", (req: Request, res: Response) => {
  login(req, res);
});

export default router;
