import express from "express";
import type {Express, Request, Response} from "express";
import cors from "cors";

import { pets } from "./data/pets";
import type { Pet } from "./data/pets";



const PORT = process.env.PORT || 8000;
const app: Express = express();

app.use(cors())

app.get("/", (req: Request, res: Response<{message: string}>): void => {
    res.json({ message: "Welcome to the Pet Adoption API" });
});

type PetQueryParams = {
    species?: string;
    adopted?: string;
};

app.get("/pets", (req: Request<{},unknown,{}, PetQueryParams>, res: Response<Pet[]>): void => {
    const { species, adopted } = req.query;

    let filteredPets: Pet[] = pets;

    if (species) {
        filteredPets = filteredPets.filter((pet: Pet): boolean => pet.species.toLowerCase() === (species as string).toLowerCase());
    }

    if (adopted) {
        const adoptedStatus: boolean = adopted.toLowerCase() === "true" ? true : false;
        console.log(`Filtering pets by adopted status: ${adoptedStatus}`);
        filteredPets = filteredPets.filter((pet: Pet): boolean => pet.adopted === adoptedStatus);
    }

    res.send(filteredPets);
});

app.get("/pets/:id", (req: Request<{id: string}>, res: Response<Pet | {message: string}>): void => {
    const petId = parseInt(req.params.id, 10);
    const pet: Pet | undefined = pets.find((pet:Pet): boolean => pet.id === petId);
    
    if (!pet) {
        res.status(404).json({ message: "Pet not found" });
    } else {
        res.send(pet);
    }
});





app.use((req: Request, res: Response<{message: string}>): void => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, (): void => {
    console.log(`Listening on port: ${PORT}`);
});