/**
 * Uber_bet - Development Notes and Git Workflow
 * 
 * This document explains the development workflow and git practices
 * used throughout the Uber_bet project.
 */

# Uber_bet Development Workflow

## Git Branch Structure

The project follows a feature branch workflow:

```
main (production ready)
  └── develop (development branch)
      ├── feature/auth-screens
      ├── feature/trip-management
      ├── feature/payment-integration
      ├── feature/real-time-tracking
      ├── feature/navigation
      └── ... other features
```

### Branch Naming Conventions

- **Feature branches**: `feature/descriptive-feature-name`
- **Bugfix branches**: `fix/bug-description`
- **Hotfix branches**: `hotfix/critical-issue`
- **Release branches**: `release/v1.0.0`

## Commit Message Convention

Follow conventional commits for clear commit history:

```
<type>: <subject>

<body (optional)>

<footer (optional)>
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring without feature or bug changes
- `test`: Adding or updating tests
- `chore`: Build, dependencies, or tooling changes
- `perf`: Performance improvements

### Examples

```
feat: add real-time trip tracking with animated markers
fix: resolve Firebase authentication token timeout
docs: update setup guide with API key configuration
refactor: extract payment logic into separate service
test: add unit tests for fare calculation helper
```

## Development Workflow

### 1. Start a New Feature

```bash
# Create and checkout new feature branch
git checkout -b feature/my-new-feature

# Or pull from develop first
git checkout develop
git pull origin develop
git checkout -b feature/my-new-feature
```

### 2. During Development

```bash
# Make changes to files
# ... edit src/components/MyComponent.tsx

# Stage changes
git add src/components/MyComponent.tsx

# Or stage all changes
git add .

# Commit with descriptive message
git commit -m "feat: add MyComponent with validation"

# Make more changes and commits as needed
git commit -m "feat: add MyComponent styling"
git commit -m "fix: resolve MyComponent prop types"
```

### 3. Push to Remote

```bash
# First push may require setting upstream
git push -u origin feature/my-new-feature

# Subsequent pushes
git push origin feature/my-new-feature
```

### 4. Create Pull Request

- Go to GitHub/GitLab
- Create PR from `feature/my-new-feature` to `develop`
- Add descriptive title and description
- Link related issues
- Request code review

### 5. Merge to Main

After code review and testing:

```bash
# Switch to develop
git checkout develop

# Pull latest
git pull origin develop

# Merge feature branch
git merge feature/my-new-feature

# Push to develop
git push origin develop

# When ready for production
git checkout main
git pull origin main
git merge develop
git push origin main
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

### 6. Clean up

```bash
# Delete local branch
git branch -d feature/my-new-feature

# Delete remote branch
git push origin --delete feature/my-new-feature
```

## Code Review Checklist

Before requesting review, ensure:

- [ ] Code follows TypeScript strict mode
- [ ] No console.logs left (except in development)
- [ ] All imports/exports are clean
- [ ] Comments follow the JSDoc convention
- [ ] File header has Feature/Branch/Commit info
- [ ] No hardcoded values (use constants)
- [ ] Error handling is implemented
- [ ] Tests pass locally
- [ ] Code is formatted (npm run format)

## File Header Convention

Every new file should start with this header:

```typescript
/**
 * Uber_bet - File Description
 * Feature: feature-name
 * Branch: feature/branch-name
 * Commit: git commit message
 */
```

Example:

```typescript
/**
 * Uber_bet - Payment Screen Component
 * Feature: Payment processing with multiple gateways
 * Branch: feature/payment-integration
 * Commit: feat: add payment screen with Stripe and Mercado Libre support
 */
```

## Useful Git Commands

### View commit history
```bash
git log --oneline -10
git log --graph --all --oneline
```

### See what changed
```bash
git diff
git diff feature/my-feature develop
git diff HEAD~3
```

### Undo changes
```bash
# Discard local changes
git checkout -- src/file.ts

# Unstage files
git reset HEAD src/file.ts

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### Stash changes temporarily
```bash
# Save work in progress
git stash

# List stashes
git stash list

# Apply stash
git stash pop
```

### Interactive rebase (before PR)
```bash
# Rebase last 3 commits
git rebase -i HEAD~3

# Clean up commit history before merging
git rebase -i develop
```

## Pull Request Template

Use this template for PRs:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation
- [ ] Refactoring

## Related Issues
Fixes #123
Relates to #124

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] No breaking changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] All tests passing
```

## Common Scenarios

### "I committed to the wrong branch"

```bash
# Create correct branch from current
git branch feature/correct-name

# Reset current branch
git reset --hard origin/develop

# Switch to correct branch
git checkout feature/correct-name
```

### "I need to update my PR with latest changes"

```bash
git fetch origin
git rebase origin/develop
git push -f origin feature/my-feature
```

### "I want to see what's different from develop"

```bash
git diff develop
git diff --stat develop
```

### "I made a mistake in the last commit message"

```bash
# If not pushed yet
git commit --amend -m "correct message"

# If already pushed (risky, use with caution)
git commit --amend -m "correct message"
git push -f origin feature/my-feature
```

## Best Practices

1. **Commit Often**: Make small, logical commits
2. **Write Clear Messages**: Use conventional commits
3. **Pull Before Push**: Always pull latest before pushing
4. **Use .gitignore**: Don't commit node_modules, .env files, etc.
5. **Code Review**: Always get at least one review before merging
6. **Keep Branches Updated**: Rebase on develop regularly
7. **Delete Old Branches**: Clean up merged branches
8. **Tag Releases**: Tag major versions (v1.0.0)

## Useful Resources

- [Git Documentation](https://git-scm.com/doc)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Git Tips & Tricks](https://git-scm.com/tips)

---

**Last Updated**: May 2026
