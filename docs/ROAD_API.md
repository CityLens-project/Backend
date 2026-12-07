# Road API reference

**PROJECT_URL** `https://citylens.up.railway.app/`

Routes start with `/api/roads`. All endpoints require login. For browser requests, use `credentials: "include"` to send the `access_token` cookie. Any authenticated user can read roads; only admins and decision-makers can create, update, or delete them.

## Get all roads

**GET** `/api/roads`

No request body.

Returns `{ "message": "Roads retrieved successfully", "success": true, "data": [ ... ] }`.

## Get a road by ID

**GET** `/api/roads/:id`

No request body. Replace `:id` with the road's MongoDB ID.

Returns `{ "message": "Road retrieved successfully", "success": true, "data": { ... } }`.

## Create a road

**POST** `/api/roads`

Send JSON:

```json
{
  "road_name": "Example Road",
  "speed_limit": 60,
  "start_location_id": "507f1f77bcf86cd799439011",
  "end_location_id": "507f1f77bcf86cd799439012",
  "geom": {
    "type": "LineString",
    "coordinates": [
      [31.2357, 30.0444],
      [31.2400, 30.0470]
    ]
  }
}
```

Required: `road_name`, `speed_limit` (at least 1), `start_location_id`, `end_location_id`, and `geom.coordinates`. Location IDs must be MongoDB IDs. Coordinates are `[longitude, latitude]` pairs; provide at least two valid pairs. `geom.type` defaults to `LineString`. Optional `status`: `open`, `closed`, or `under_maintenance` (defaults to `open`). Road length is calculated by the backend from the coordinates; do not send `length`.

Returns HTTP 201: `{ "message": "Road created successfully", "success": true, "data": { ... } }`.

## Update a road

**PATCH** `/api/roads/:id`

Send one or more fields supported by the create request. The body cannot be empty. Updating `geom` recalculates the road length.

Returns `{ "message": "Road updated successfully", "success": true, "data": { ... } }`.

## Delete a road

**DELETE** `/api/roads/:id`

No request body. This permanently deletes the road.

Returns `{ "message": "Road deleted successfully", "success": true, "data": { ... } }` with the deleted road.

## Errors

Errors return `{ "success": false, "message": "..." }`. Common statuses: `400` for invalid input or ID, `403` for missing login or insufficient role, and `404` when the road does not exist.
