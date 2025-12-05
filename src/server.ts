import express from "express";
import loginRoutes from "./routes/login.route";
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors());

app.use(loginRoutes);

app.listen(8000, () => console.log("Server is running on port 8000"));
