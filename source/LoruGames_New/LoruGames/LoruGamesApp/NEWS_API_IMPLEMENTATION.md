# News System Backend API Implementation Guide

This document outlines the required backend API endpoints for the news system.

## MongoDB Schema

Create a new collection called `news` with the following schema:

```javascript
const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxLength: 200
  },
  content: {
    type: String,
    required: true,
    trim: true,
    maxLength: 10000
  },
  creator: {
    type: String,
    required: true,
    // This should be the admin user's email or name
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Update updatedAt before saving
newsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});
```

## Required API Endpoints

### 1. Admin Endpoints (Protected - Admin Only)

#### GET /api/admin/news
- **Purpose**: Get all news posts for admin management
- **Auth**: Admin only
- **Response**: 
```json
{
  "success": true,
  "posts": [
    {
      "_id": "...",
      "title": "Post Title",
      "content": "Post content...",
      "creator": "admin@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z",
      "isActive": true
    }
  ]
}
```

#### POST /api/admin/news
- **Purpose**: Create a new news post
- **Auth**: Admin only
- **Body**:
```json
{
  "title": "Post Title",
  "content": "Post content with markdown support..."
}
```
- **Response**:
```json
{
  "success": true,
  "post": {
    "_id": "...",
    "title": "Post Title",
    "content": "Post content...",
    "creator": "admin@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### PUT /api/admin/news/:id
- **Purpose**: Update an existing news post
- **Auth**: Admin only
- **Body**:
```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```
- **Response**:
```json
{
  "success": true,
  "post": {
    "_id": "...",
    "title": "Updated Title",
    "content": "Updated content...",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### DELETE /api/admin/news/:id
- **Purpose**: Delete a news post
- **Auth**: Admin only
- **Response**:
```json
{
  "success": true,
  "message": "News post deleted successfully"
}
```

### 2. Public/Teacher Endpoints

#### GET /api/news
- **Purpose**: Get all active news posts for teachers/users
- **Auth**: Authenticated users (teachers)
- **Response**:
```json
{
  "success": true,
  "posts": [
    {
      "_id": "...",
      "title": "Post Title",
      "content": "Post content...",
      "createdAt": "2024-01-01T00:00:00.000Z"
      // Note: creator field is NOT included for security
    }
  ]
}
```

#### GET /api/news/recent
- **Purpose**: Get the most recent news post for banner notification
- **Auth**: Authenticated users (teachers)
- **Response**:
```json
{
  "success": true,
  "post": {
    "_id": "...",
    "title": "Latest Post Title",
    "content": "Latest post content...",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Implementation Notes

1. **Authentication**: All admin endpoints should check for admin role
2. **Validation**: Validate title and content length limits
3. **Sanitization**: Sanitize input to prevent XSS attacks
4. **Pagination**: Consider adding pagination for /api/news if there are many posts
5. **Sorting**: Return posts sorted by createdAt DESC (newest first)
6. **Error Handling**: Proper error responses with appropriate HTTP status codes

## Security Considerations

1. The `creator` field should only be visible in admin endpoints
2. Content should be sanitized but preserve markdown formatting
3. Rate limiting on POST/PUT/DELETE endpoints
4. Input validation and length restrictions
5. Only active posts (isActive: true) should be returned to non-admin users

## File Locations

Backend routes should be added to:
- `routes/api/admin.js` (for admin endpoints)
- `routes/api/news.js` (for public endpoints, new file)

Database model:
- `models/News.js` (new file)
