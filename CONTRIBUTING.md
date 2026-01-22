# Contributing Guidelines

Thank you for contributing to this project!

## Code Review Standards

### What reviewers look for:

1. **Correctness** - Does the code do what it's supposed to do?
2. **Security** - Are there any vulnerabilities introduced?
3. **Performance** - Are there any obvious performance issues?
4. **Maintainability** - Is the code easy to understand and modify?

## Pull Request Requirements

- PRs must have a clear description of what changed and why
- All CI checks must pass before merging
- At least one approval is required
- Squash commits when merging to keep history clean

## Commit Message Format

Use conventional commits format:

```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example: `feat(auth): add password reset functionality`

## Code Quality Requirements

- No `any` types in TypeScript - use proper typing
- No `console.log` in production code - use the logger
- No commented-out code - delete it or use version control
- No magic numbers - use named constants
- No TODO comments without linked issues

## Documentation Requirements

- Public APIs must have JSDoc comments
- Complex algorithms should have explanatory comments
- README must be updated if public interfaces change
- Add inline comments for non-obvious business logic

## Testing Standards

- Minimum 80% code coverage for new code
- Integration tests for API endpoints
- Unit tests for business logic
- No flaky tests - fix or remove them
