import express from "express";
import type {Express} from "express";

const app: Express = express();

const PORT = process.env.PORT || 8000;

const pet: {
    name: string;
    species: string;
    adopted: boolean;
    age: number;
}= {
    name: "Buddy",
    species: "Dog",
    adopted: true,
    age: 3
};

app.get("/", (req, res): void => {
    res.send(pet);
});

app.listen(PORT, (): void => {
    console.log(`Listening on port: ${PORT}`);
});