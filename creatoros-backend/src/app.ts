import express from "express"
import cors from "cors";
import { errorHandler } from "./middleware/error.middleware";
import authRoutes from "./routes/auth.routes"
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import workspaceRoutes from "./routes/workspace.routes";
import taskRoutes from "./routes/task.route"

const app = express()
app.use(cors())
app.use(helmet());
app.use(
    rateLimit({
        windowMs:15*60*1000,
        max:100,
    })
)
app.use(express.json());
app.use(errorHandler)
app.use("/api/workspaces", workspaceRoutes)
app.use("/api/tasks", taskRoutes);
app.get('/health', (req, res)=>{
    res.send("API is running"); 
});
app.use("/api/auth", authRoutes)

export default app;