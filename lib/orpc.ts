import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { AppRouter } from "@/src/infrastructure/rpc/user.router";

/**
 * This is the client for the BROWSER.
 * It is configured to make real HTTP requests to your Next.js API route.
 */
const BASE_RPC_URL = "http://localhost:3000";
export const orpcClient = createORPCClient<AppRouter>(
	new RPCLink({
		url: `${BASE_RPC_URL}/api/orpc`,
	}),
);
