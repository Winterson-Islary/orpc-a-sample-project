"use client";
import { type FormEvent, useEffect, useState } from "react";
import { orpcClient } from "@/lib/orpc";
import type { User } from "@/src/domain/entities/User";

export default function Home() {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);

	// Function to fetch users from the oRPC endpoint
	const fetchUsers = async () => {
		setLoading(true);
		try {
			const fetchedUsers = await orpcClient.users.getUsers();
			setUsers(fetchedUsers);
		} catch (error) {
			console.error("Failed to fetch users:", error);
			alert("Could not load users.");
		} finally {
			setLoading(false);
		}
	};

	// Fetch data when the component mounts
	// biome-ignore lint/correctness/useExhaustiveDependencies: <>
	useEffect(() => {
		fetchUsers();
	}, []);

	// Handler for the form submission
	const handleCreateUser = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const name = formData.get("name") as string;
		const email = formData.get("email") as string;

		try {
			// Call the mutation with a typed input object.
			await orpcClient.users.createUser({ name, email });

			// Refetch users to update the list with the new entry
			await fetchUsers();

			(event.target as HTMLFormElement).reset();
		} catch (error) {
			console.error("Failed to create user:", error);
			alert("Failed to create user. Check console for details.");
		}
	};

	return (
		<main className="mx-auto min-h-screen max-w-screen-lg font-sans">
			<h1 className="mb-6 font-bold text-3xl">Clean Architecture + oRPC</h1>

			<form className="mb-8 rounded-lg border p-4" onSubmit={handleCreateUser}>
				<h2 className="mb-2 font-semibold text-xl">Add New User</h2>
				<div className="flex flex-col gap-2">
					<input
						className="rounded border p-2"
						name="name"
						placeholder="Name"
						required
					/>
					<input
						className="rounded border p-2"
						name="email"
						placeholder="Email"
						required
						type="email"
					/>
					<button
						className="rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
						type="submit"
					>
						Create User
					</button>
				</div>
			</form>

			<div>
				<h2 className="mb-2 font-semibold text-xl">Current Users</h2>
				{loading ? (
					<p>Loading...</p>
				) : (
					<ul className="list-inside list-disc">
						{users.map((user) => (
							<li key={user.id}>
								{user.name} ({user.email.value})
							</li>
						))}
					</ul>
				)}
			</div>
		</main>
	);
}
