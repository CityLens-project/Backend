# User API reference

All routes start with `/api/users`. Send JSON with `Content-Type: application/json`.
For browser requests, use `credentials: "include"` to send the `access_token` cookie.

**PROJECT_URL** `https://citylens.up.railway.app/`

All endpoints require login. Only admins can list all users. For a specific user, only that user or an admin can read, update, or delete the account.

## Get all users

**GET** `/api/users`

No request body. Admin only. Returns active users; deleted users are excluded. The response is not paginated.

Returns:

```json
{
  "message": "Users retrieved successfully",
  "success": true,
  "data": [
    {
      "_id": "USER_ID",
      "firstName": "Alex",
      "lastName": "Example",
      "email": "alex@example.com",
      "role": "citizen",
      "isDeleted": false,
      "isVerified": true
    }
  ]
}
```

## Get user by ID

**GET** `/api/users/:id`

No request body. Replace `:id` with the user's 24-character MongoDB ID. Only the user or an admin can access it.

Returns:

```json
{
  "message": "User retrieved successfully",
  "success": true,
  "data": {
    "_id": "USER_ID",
    "firstName": "Alex",
    "lastName": "Example",
    "email": "alex@example.com",
    "role": "citizen",
    "isDeleted": false,
    "isVerified": true
  }
}
```

## Update user by ID

**PATCH** `/api/users/:id`

Only the user or an admin can update the account. Send one or both supported fields:

```json
{
  "firstName": "Alexandra",
  "lastName": "Example"
}
```

Each field is optional, but the body cannot be empty. Names must be 3-30 characters. Other fields are not accepted.

Returns `{ "message": "User updated successfully", "success": true, "data": { ... } }` with the updated user. Password hashes are not returned.

## Delete user by ID

**DELETE** `/api/users/:id`

No request body. Only the user or an admin can delete the account. This is a soft delete: the user is marked deleted and excluded from user listings.

Returns: `{ "message": "User deleted successfully", "success": true }`.

## Errors

Errors return JSON with `success: false` and a `message`.

- `400` - invalid ID or request fields.
- `403` - not logged in or not allowed to access that user.
- `404` - user not found or already deleted.
- `500` - unexpected server error.

Responses may also include `correlationId` and `stack`; show the message to the user, not the stack.
