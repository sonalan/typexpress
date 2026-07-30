export type Pet = {
    id: number;
    name: string;
    species: string;
    breed: string;
    age: number;
    adopted: boolean;
    intakeDate: Date;
    adoptionDate?: null | Date;
    medicalRecords: {
        vaccinations: string[];
        weightKg: number;
        micochipId: null | string;
    };
    photo: string;
};

export const pets: Pet[] = [
    {
        id: 1,
        name: "Buddy",
        species: "Dog",
        breed: "Golden Retriever",
        age: 3,
        adopted: true,
        intakeDate: new Date("2023-01-01"),
        adoptionDate: new Date("2023-06-01"),
        medicalRecords: {
            vaccinations: ["Rabies", "Distemper"],
            weightKg: 30,
            micochipId: "CHIP-123"
        },
        photo: "/images/buddy.jpg"
    },
    {
        id: 2,
        name: "Whiskers",
        species: "Cat",
        breed: "Maine Coon",
        age: 2,
        adopted: false,
        intakeDate: new Date("2023-02-01"),
        medicalRecords: {
            vaccinations: ["Rabies"],
            weightKg: 5,
            micochipId: null
        },
        photo: "/images/whiskers.jpg"
    }
];