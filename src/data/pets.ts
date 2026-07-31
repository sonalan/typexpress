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
    },
    {
        id: 3,
        name: "Nemo",
        species: "Fish",
        breed: "Clownfish",
        age: 1,
        adopted: false,
        intakeDate: new Date("2023-03-01"),
        medicalRecords: {
            vaccinations: [],
            weightKg: 0.1,
            micochipId: null
        },
        photo: "/images/nemo.jpg"
    },
    {
        id: 4,
        name: "Daisy",
        species: "Dog",
        breed: "Beagle",
        age: 2,
        adopted: false,
        intakeDate: new Date("2023-04-01"),
        medicalRecords: {
            vaccinations: ["Rabies"],
            weightKg: 10,
            micochipId: null
        },
        photo: "/images/daisy.jpg"
    },
    {
        id: 5,
        name: "Luna",
        species: "Cat",
        breed: "Siamese",
        age: 10,
        adopted: false,
        intakeDate: new Date("2023-05-01"),
        medicalRecords: {
            vaccinations: ["Rabies"],
            weightKg: 4,
            micochipId: null
        },
        photo: "/images/luna.jpg"
    },
    {
        id: 6,
        name: "Charlie",
        species: "Dog",
        breed: "Labrador Retriever",
        age: 7,
        adopted: true,
        intakeDate: new Date("2023-06-01"),
        adoptionDate: new Date("2023-07-01"),
        medicalRecords: {
            vaccinations: ["Rabies", "Distemper"],
            weightKg: 35,
            micochipId: "CHIP-456"
        },
        photo: "/images/charlie.jpg"
    },
    {
        id: 7,
        name: "Mittens",
        species: "Cat",
        breed: "Persian",
        age: 9,
        adopted: false,
        intakeDate: new Date("2023-07-01"),
        medicalRecords: {
            vaccinations: ["Rabies"],
            weightKg: 6,
            micochipId: null
        },
        photo: "/images/mittens.jpg"
    }
];