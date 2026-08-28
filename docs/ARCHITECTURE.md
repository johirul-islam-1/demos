# Architecture

## Golden flow

User
 -> React
 -> Fastify API
 -> Domain modules
 -> AI structured output
 -> validation
 -> workflow state machine
 -> audit log

AI never directly mutates database.
