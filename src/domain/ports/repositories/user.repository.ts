import type { User } from "../../entities/User";

export interface UserRepository {
	findAll(): Promise<User[] | null>;
	save(user: User): Promise<void>;
}
