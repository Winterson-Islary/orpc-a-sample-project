import type { User } from "@/src/domain/entities/User";
import type { UserRepository } from "@/src/domain/ports/repositories/user.repository";

export class GetAllUsersUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(): Promise<User[]> {
		return await this.userRepository.findAll();
	}
}
