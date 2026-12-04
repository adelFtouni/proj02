import bcrypt from "bcrypt";
import { IPasswordService } from "./IPasswordService";

export class PasswordService implements IPasswordService {

    private readonly saltRounds = 12;

    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, this.saltRounds);
    }

    async compare(
        password: string,
        passwordHash: string
    ): Promise<boolean> {
        return bcrypt.compare(password, passwordHash);
    }
}