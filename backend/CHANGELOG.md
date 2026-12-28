# Changelog

All notable backend changes to Rief are documented in this file.

## [1.1.0] - 2026-12-28

### Added

- Complete profile management functionality, including creation, retrieval, updating and deletion.
- Public profile lookup using unique handles.
- Profile type management for personal and business accounts.
- OpenAPI Profile documentation for the backend API.

### Changed

- Redesigned the backend architecture around the profile module.
- Updated the Prisma profile model and related database operations.
- Improved profile validation and repository structure.

### Removed

- Membership and organisation models to simplify the initial backend architecture.

## [1.0.0] - 2026-12-26

### Added

- Initial backend project structure.
- Prisma integration.
- Authentication integration.
- Centralized application error handling.
- Initial database models for profiles, organisations and memberships.
- Profile and organisation repositories and validation schemas.
- Initial onboarding API endpoint.
