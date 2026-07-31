import type { Request, Response, NextFunction } from "express";

export const validatePetId = (
    req: Request<{id: string}>, 
    res: Response<{message: string}>, 
    next: NextFunction

) => {
    const {id} = req.params;
    const petId = parseInt(id, 10);
    if (isNaN(petId) || petId <= 0) {
        res.status(400).json({ message: "Invalid pet ID" });
    } else {
        next();
    }
}