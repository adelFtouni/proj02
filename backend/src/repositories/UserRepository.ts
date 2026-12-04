
import { pool } from "../config/database";
import { User } from "../models/User";
import { IUserRepository, CreateUserData } from "./IUserRepository";

type UserRow = {
    id: string;
    full_name: string;
    email: string;
    password_hash: string;
    created_at: Date | string;
};

export class UserRepository implements IUserRepository {
 async findAll(): Promise<User[] | null> {
        const results = await pool.query(
            `SELECT * FROM users`
        );

        
        const rows = results.rows as UserRow[];
        if (!rows) {
            return null;
        }

        return rows.map(row => this.toUser(row));
    }

    private toUser(row: UserRow): User {
        return new User(
            row.id,
            row.full_name,
            row.email,
            row.password_hash,
            new Date(row.created_at)
        );
    }

    async findByEmail(email: string): Promise<User | null> {

        const result = await pool.query(
            `SELECT id, full_name, email, password_hash, created_at
             FROM users
             WHERE email = $1
             LIMIT 1`,
            [email]
        );

        const row = result.rows[0] as UserRow | undefined;

        if (!row) {
            return null;
        }

        return this.toUser(row);
    }

    async findById(id: string): Promise<User | null> {

        const result = await pool.query(
            `SELECT id, full_name, email, password_hash, created_at
             FROM users
             WHERE id = $1
             LIMIT 1`,
            [id]
        );

        const row = result.rows[0] as UserRow | undefined;

        if (!row) {
            return null;
        }

        return this.toUser(row);
    }

    async create(data: CreateUserData): Promise<User> {

        const result = await pool.query(
            `INSERT INTO users (
                full_name,
                email,
                password_hash
            )
            VALUES ($1, $2, $3)
            RETURNING id, full_name, email, password_hash, created_at`,
            [
                data.fullName,
                data.email,
                data.passwordHash
            ]
        );

        const row = result.rows[0] as UserRow | undefined;

        if (!row) {
            throw new Error("Failed to create user");
        }

        return this.toUser(row);
    }
}
