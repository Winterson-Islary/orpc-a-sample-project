// import z from 'zod';

// const ENV = z.object({
//   NEXT_PUBLIC_RPC_BASE_URL: z.url(),
// });
// export type EnvType = z.infer<typeof ENV>;

// const parsedEnv = ENV.safeParse(process.env);

// if (!parsedEnv.success) {
//   console.error(
//     '❌ Invalid environment variables:',
//     JSON.stringify(parsedEnv.error.flatten().fieldErrors, null, 2)
//   );
//   process.exit(1);
// }
// console.log(parsedEnv.data.NEXT_PUBLIC_RPC_BASE_URL);
// export const env = parsedEnv.data;
