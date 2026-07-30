import express from "express";
import type {Express} from "express";

const app: Express = express();

const PORT = process.env.PORT || 8000;

app.get("/", (req, res): void => {
    res.send("Hello World!");
});

app.listen(PORT, (): void => {
    console.log(`Listening on port: ${PORT}`);
});