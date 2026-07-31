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
    adopted?: "true" | "false";
    minAge?: string;
    maxAge?: string;
};

app.get("/pets", (req: Request<{},unknown,{}, PetQueryParams>, res: Response<Pet[]>): void => {
    const { species, adopted, minAge, maxAge } = req.query;

    let filteredPets: Pet[] = pets;

    if (species) {
        filteredPets = filteredPets.filter((pet: Pet): boolean => pet.species.toLowerCase() === (species as string).toLowerCase());
    }

    if (adopted) {
        filteredPets = filteredPets.filter((pet: Pet): boolean => pet.adopted === JSON.parse(adopted));
    }

    if (minAge) {
        filteredPets = filteredPets.filter((pet: Pet): boolean => pet.age >= parseInt(minAge, 10));
    }

    if (maxAge) {
        filteredPets = filteredPets.filter((pet: Pet): boolean => pet.age <= parseInt(maxAge, 10));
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