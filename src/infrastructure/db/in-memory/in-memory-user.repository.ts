import type { User } from "@/src/domain/entities/User";
import type { UserRepository } from "@/src/domain/ports/repositories/user.repository";
import { Email } from "@/src/domain/value-objects/Email";

/**
 * This is an "adapter" that implements the UserRepository port.
 * It uses a simple in-memory array for persistence. In a real app,
 * this would be replaced by a Prisma, TypeORM, or other database client.
 */
export class InMemoryUserRepository implements UserRepository {
	private readonly users: User[] = [
		{
			id: "something",
			name: "Jefferson",
			email: Email.create("jeff@mail.com"),
		},
	];

	async findAll(): Promise<User[] | null> {
		const users = this.users;
		return users || null;
	}
	async save(user: User): Promise<void> {
		const userIndex = this.users.findIndex((u) => u.id === user.id);
		if (userIndex >= 0) {
			this.users[userIndex] = user;
		} else {
			this.users.push(user);
		}
	}
}
