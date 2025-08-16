export class Email {
	public readonly value: string;
	private constructor(value: string) {
		this.value = value;
	}
	public static create(email: string): Email {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email))
			throw new Error(`Invalid email format ${email}`);
		return new Email(email);
	}
}
