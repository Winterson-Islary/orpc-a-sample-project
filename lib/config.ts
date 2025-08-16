import z from "zod";

const ENV = z.object({
	PORT: z.coerce.number().int().positive(),
});
export type EnvType = z.infer<typeof ENV>;

const parsedEnv = ENV.safeParse(process.env);

if (!parsedEnv.success) {
	console.error(
		"❌ Invalid environment variables:",
		JSON.stringify(parsedEnv.error.flatten().fieldErrors, null, 2),
	);
	process.exit(1);
}

export const env = parsedEnv.data;
