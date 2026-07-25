# Digital Business Card
A simple Node.js HTTP server (no framework) that serves personal info across multiple routes.

## Features
- Home, About, Skills, Contact routes
- Custom 404 handling for unknown routes

## Tech
Node.js core `http` module — built without Express to understand raw request/response handling.

## How to run
1. Clone the repo
2. `node server.js`
3. Visit `http://localhost:3000`

## What I learned
- How Node's http module handles req/res
- Why res.end() is required to close a response
- Routing manually via req.url