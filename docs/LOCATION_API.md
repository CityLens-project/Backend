# Location API reference

**PROJECT_URL** `https://citylens.up.railway.app/`

Routes start with `/api/locations`. All endpoints require login. For browser requests, use `credentials: "include"` to send the `access_token` cookie. Any authenticated user can read locations; only admins and decision-makers can create, update, or delete them.

## Get all locations

**GET** `/api/locations`

No request body.

Returns `{ "message": "Locations retrieved successfully", "success": true, "data": [ ... ] }`.

## Get a location by ID

**GET** `/api/locations/:id`

No request body. Replace `:id` with the location's MongoDB ID.

Returns `{ "message": "Location retrieved successfully", "success": true, "data": { ... } }`.

## Create a location

**POST** `/api/locations`

Send JSON:

```json
{
  "latitude": 30.0444,
  "longitude": 31.2357,
  "address": "Cairo",
  "zone": "Downtown"
}
```

`latitude` and `longitude` are required numbers: latitude is -90 to 90; longitude is -180 to 180. `address` and `zone` are optional strings or `null`. The backend generates the GeoJSON `geom` point from the coordinates.

Returns HTTP 201: `{ "message": "Location created successfully", "success": true, "data": { ... } }`.

## Update a location

**PATCH** `/api/locations/:id`

Send one or more fields from the create request. The body cannot be empty. Coordinate updates regenerate the GeoJSON point.

Returns `{ "message": "Location updated successfully", "success": true, "data": { ... } }`.

## Delete a location

**DELETE** `/api/locations/:id`

No request body. This permanently deletes the location.

Returns `{ "message": "Location deleted successfully", "success": true, "data": { ... } }` with the deleted location.

## Errors

Errors return `{ "success": false, "message": "..." }`. Common statuses: `400` for invalid coordinates or ID, `403` for missing login or insufficient role, and `404` when the location does not exist.
