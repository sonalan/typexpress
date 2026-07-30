type Pet = {
    name: string;
    species: string;
    adopted: boolean;
    age: number;
};

export const pets: Pet[] = [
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