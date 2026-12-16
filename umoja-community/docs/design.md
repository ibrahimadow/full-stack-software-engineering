# Umoja Community: Design Document

## User Stories
1. As a visitor, I want to register so that I can join communities.
2. As a user, I want to search communities by name so that I can find ones I like.
3. As a user, I want to create a community so that I can bring people together.
4. As a user, I want to join a community so that I can take part.
5. As a member, I want to write posts so that I can share ideas.
6. As a member, I want to comment on posts so that I can join discussions.
7. As a community admin, I want to remove posts so that the space stays safe.

## Roles
### Platform level
- Admin: manages all users and communities
- User: creates and joins communities

### Community level
- Admin: manages one community, its members and posts
- Member: posts and comments in that community

## Entities
- User: id, name, email, passwordHash, role, createdAt
- Community: id, name, description, type, createdAt
- Membership: id, userId, communityId, role, joinedAt
- Post: id, communityId, authorId, title, content, createdAt
- Comment: id, postId, authorId, content, createdAt

## API
| Method | Endpoint | Description | Success | Error |
|--------|----------|-------------|---------|-------|
| GET | /api/communities?search= | List communities, optionally filtered by name | 200 | - |
| GET | /api/communities/:id | Get one community | 200 | 404 |
| POST | /api/communities | Create a community | 201 | - |