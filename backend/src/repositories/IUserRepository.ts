
import { User } from "../models/User";

export type CreateUserData = {
    fullName: string;
    email: string;
    passwordHash: string;
};

export interface IUserRepository {
    findByEmail(email: string): Promise<User | null>;

    findById(id: string): Promise<User | null>;

    findAll() : Promise <User[] | null >;

    create(data: CreateUserData): Promise<User>;


}
