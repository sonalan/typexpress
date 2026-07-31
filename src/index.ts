import express from "express";
import type {Express, Request, Response} from "express";
import cors from "cors";

import petRouter from "./routes/pets.routes";

const PORT = process.env.PORT || 8000;
const app: Express = express();

app.use(cors())
app.use("/pets", petRouter);

app.get("/", (req: Request, res: Response<{message: string}>): void => {
    res.json({ message: "Welcome to the Pet Adoption API" });
});







app.use((req: Request, res: Response<{message: string}>): void => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, (): void => {
    console.log(`Listening on port: ${PORT}`);
});