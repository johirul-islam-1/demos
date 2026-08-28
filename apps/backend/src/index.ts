import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import path from "node:path";

const app = Fastify({
  logger: true
});

app.get("/health", async () => ({
  status: "ok",
  service: "ops-ai-api"
}));

async function start() {

  const frontendPath = path.join(
    __dirname,
    "../../frontend/dist"
  );

  await app.register(fastifyStatic, {
    root: frontendPath
  });

  app.get("/", async (_, reply) => {
    return reply.sendFile("index.html");
  });

  const port = Number(process.env.PORT) || 3001;

  await app.listen({
    port,
    host: "0.0.0.0"
  });
}

start().catch((error) => {
  app.log.error(error);
  process.exit(1);
});