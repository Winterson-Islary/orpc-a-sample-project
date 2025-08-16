import type { Email } from "../value-objects/Email";

export class User {
	public readonly id: string;
	public readonly name: string;
	public readonly email: Email;

	private constructor(id: string, name: string, email: Email) {
		this.id = id;
		this.name = name;
		this.email = email;
	}
	public static create(id: string, name: string, email: Email): User {
		if (!name || name.trim().length < 2)
			throw new Error("username should be at least 2 characters long");
		return new User(id, name, email);
	}
}
