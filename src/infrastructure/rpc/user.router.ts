import { os } from "@orpc/server";
import { z } from "zod";
import { CreateUserUseCase } from "@/src/application/use-cases/user/create-user/create-user.use-case";
import { GetAllUsersUseCase } from "@/src/application/use-cases/user/get-all-users/get-all-users.use-case";
import { InMemoryUserRepository } from "@/src/infrastructure/db/in-memory/in-memory-user.repository";

console.log("✅ [Server] user.router.ts module loaded.");

// --- Composition Root for the RPC layer ---
console.log("[Server] Instantiating dependencies...");
const userRepository = new InMemoryUserRepository();
const createUserUseCase = new CreateUserUseCase(userRepository);
const getAllUsersUseCase = new GetAllUsersUseCase(userRepository);
console.log("✅ [Server] Dependencies instantiated successfully.");
// ---

const getUsersProcedure = os
	.handler(async () => {
		try {
			console.log("⏳ [Server] Executing GetAllUsersUseCase...");
			const users = await getAllUsersUseCase.execute();
			console.log("✅ [Server] GetAllUsersUseCase executed successfully.");
			return users;
		} catch (error) {
			console.error("❌ [Server] Error inside getUsersProcedure:", error);
			// Re-throwing the error for handler to catch
			throw error;
		}
	})
	.callable();

const createUserProcedure = os
	.input(
		z.object({
			name: z.string().min(2),
			email: z.string(),
		}),
	)
	.handler(async ({ input }) => {
		console.log("⏳ [Server] Executing CreateUserUseCase...");
		await createUserUseCase.execute(input);
		console.log("⏳ [Server] CreateUserUseCase executed successfully.");
		return { success: true };
	})
	.callable();

// The router is an object containing the built procedures.
export const userRouter = {
	getUsers: getUsersProcedure,
	createUser: createUserProcedure,
};

export const appRouter = {
	users: userRouter,
};
export type AppRouter = typeof appRouter;
