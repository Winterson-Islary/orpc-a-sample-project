import { randomUUID } from "node:crypto";
import { User } from "@/src/domain/entities/User";
import type { UserRepository } from "@/src/domain/ports/repositories/user.repository";
import { Email } from "@/src/domain/value-objects/Email";
import type { CreateUserDTO } from "./create-user.dto";

export class CreateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(data: CreateUserDTO): Promise<void> {
		const email = Email.create(data.email);
		const id = randomUUID();
		const newUser = User.create(id, data.name, email);

		await this.userRepository.save(newUser);
	}
}
