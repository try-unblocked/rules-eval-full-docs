# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Build Commands

- `npm install` - Install dependencies
- `npm run build` - Build the project
- `npm run test` - Run tests
- `npm run lint` - Run linting

## Code Style Rules

- Use TypeScript strict mode (`"strict": true` in tsconfig.json)
- Always use `const` over `let` when variable is not reassigned
- Prefer `async/await` over `.then()` chains
- Use early returns to reduce nesting
- Maximum line length is 100 characters

## Error Handling

- Always wrap async operations in try/catch blocks
- Never swallow errors silently - log them at minimum
- Use custom error classes for domain-specific errors
- Include context in error messages (what operation failed, with what inputs)

## Testing Requirements

- All new functions must have unit tests
- Test files must be colocated with source files (e.g., `foo.ts` and `foo.test.ts`)
- Use descriptive test names that explain the scenario
- Mock external dependencies, never make real network calls in tests

## Security

- Never log sensitive data (passwords, tokens, PII)
- Validate all user inputs before processing
- Use parameterized queries for database operations
- Sanitize data before rendering in HTML contexts
- Always use HTTPS for external API calls
- Store secrets in environment variables, never hardcode them
