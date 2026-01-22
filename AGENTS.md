# AGENTS.md

Instructions for AI coding assistants working on this project.

## Architecture Patterns

- Follow the repository pattern for data access
- Use dependency injection for services
- Keep business logic in service classes, not controllers
- Controllers should only handle HTTP concerns (request/response)

## Naming Conventions

- Use PascalCase for classes and interfaces
- Use camelCase for functions, variables, and methods
- Use SCREAMING_SNAKE_CASE for constants
- Prefix interfaces with `I` (e.g., `IUserService`)
- Suffix repository classes with `Repository` (e.g., `UserRepository`)

## File Organization

- One class per file
- Group related files in feature folders
- Keep files under 300 lines - split if larger
- Index files (`index.ts`) should only re-export, no logic

## API Design

- Use RESTful conventions for HTTP endpoints
- Return appropriate HTTP status codes (201 for create, 204 for delete)
- Include pagination for list endpoints
- Version APIs in the URL path (`/api/v1/...`)

## Performance

- Avoid N+1 queries - use eager loading or batching
- Cache expensive computations
- Use connection pooling for database connections
- Implement request timeouts for external API calls
