import express from "express";
import type {Express} from "express";

const app: Express = express();

const PORT = process.env.PORT || 8000;

type Pet = {
    name: string;
    species: string;
    adopted: boolean;
    age: number;
};

const pets: Pet[] = [
    {
        name: "Buddy",
        species: "Dog",
        adopted: true,
        age: 3
    },
    {
        name: "Whiskers",
        species: "Cat",
        adopted: false,
        age: 2
    }

];

app.get("/", (req, res): void => {
    res.send(pets);
});

app.listen(PORT, (): void => {
    console.log(`Listening on port: ${PORT}`);
});