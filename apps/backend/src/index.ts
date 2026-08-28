import Fastify from "fastify";

const app = Fastify();

app.get("/health", async ()=>({
 status:"ok",
 service:"ops-ai-api"
}));

app.listen({port:Number(process.env.PORT)||3001,host:"0.0.0.0"});
