import { RPCHandler } from "@orpc/server/fetch";
import { appRouter } from "@/src/infrastructure/rpc/user.router";
import { AppError } from "@/src/shared/errors/AppError";

const handler = new RPCHandler(appRouter);

async function handleRequest(request: Request) {
	console.log(`✅ [Server] App Route was hit! URL: ${request.url}`);

	try {
		// The handler takes the Request object and returns a Response object.
		const { response } = await handler.handle(request, {
			prefix: "/api/orpc",
		});

		/* If the handler found a matching route, return its response.
		 Otherwise, return a standard 404. */
		return response ?? new Response("Not found", { status: 404 });
	} catch (error: unknown) {
		console.error("oRPC Server Error caught in handler:", error);

		if (error instanceof AppError) {
			return new Response(JSON.stringify({ message: error.message }), {
				status: error.statusCode,
				headers: { "Content-Type": "application/json" },
			});
		}

		return new Response(JSON.stringify({ message: "Internal Server Error" }), {
			status: 500,
			headers: { "Content-Type": "application/json" },
		});
	}
}

// Export the handler for the GET and POST HTTP methods.
export { handleRequest as GET, handleRequest as POST };
