# Road Damage API reference

**PROJECT_URL** `https://citylens.up.railway.app/`

Routes start with `/api/road-damages`. All endpoints require login. For browser requests, use `credentials: "include"` to send the `access_token` cookie. Any authenticated user can read road damages; only admins and decision-makers can create, update, or delete them.

## Get all road damages

**GET** `/api/road-damages`

No request body.

Returns `{ "message": "Road damages retrieved successfully", "success": true, "data": [ ... ] }`.

## Get a road damage by ID

**GET** `/api/road-damages/:id`

No request body. Replace `:id` with the road damage's MongoDB ID.

Returns `{ "message": "Road damage retrieved successfully", "success": true, "data": { ... } }`.

## Create a road damage

**POST** `/api/road-damages`

Send JSON:

```json
{
  "road_id": "507f1f77bcf86cd799439011",
  "report_id": "507f1f77bcf86cd799439012",
  "damage_type": "pothole",
  "severity": "high",
  "confidence": 0.92,
  "status": "pending"
}
```

Required: existing `road_id` and `report_id` MongoDB IDs, `damage_type` (`pothole`, `crack`, `rutting`, `other`), and `severity` (`low`, `medium`, `high`, `critical`). Optional: `image_path`, `video_path`, `confidence` (0-1 or `null`), `status` (`pending`, `verified`, `resolved`, `rejected`; defaults to `pending`), and `detected_at` (date; defaults to now).

Returns HTTP 201: `{ "message": "Road damage created successfully", "success": true, "data": { ... } }`.

## Update a road damage

**PATCH** `/api/road-damages/:id`

Send one or more fields supported by the create request. The body cannot be empty. If `road_id` or `report_id` is changed, the referenced record must exist.

Returns `{ "message": "Road damage updated successfully", "success": true, "data": { ... } }`.

## Delete a road damage

**DELETE** `/api/road-damages/:id`

No request body. This permanently deletes the road damage record.

Returns `{ "message": "Road damage deleted successfully", "success": true, "data": { ... } }` with the deleted record.

## Errors

Errors return `{ "success": false, "message": "..." }`. Common statuses: `400` for invalid input or ID, `403` for missing login or insufficient role, and `404` when the record or a referenced Road or Complaint Report does not exist.
