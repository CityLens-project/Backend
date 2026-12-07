# Complaint Report API reference

**PROJECT_URL** `https://citylens.up.railway.app/`

Routes start with `/api/complaint-reports`. All endpoints require login. For browser requests, use `credentials: "include"` to send the `access_token` cookie.

## Create a complaint

**POST** `/api/complaint-reports`

Send as `multipart/form-data`:

| Field | Type | Notes |
| --- | --- | --- |
| `locationId` | string | Required Location ID. |
| `description` | string | Required, 10-1000 characters. |
| `image` | file | Optional; one file maximum. |
| `video` | file | Optional; one file maximum. |

Returns `{ "message": "Your complaint sent successfully", "success": true, "data": { ... } }` with the created complaint.

## Get complaints

**GET** `/api/complaint-reports`

No request body. Admins receive all complaints; other users receive their own. The current list query may also include records marked deleted.

Returns `{ "message": "Complaints retrieved successfully", "success": true, "results": 1, "data": [ ... ] }`.

## Get a complaint by ID

**GET** `/api/complaint-reports/:id`

No request body. Replace `:id` with the complaint's MongoDB ID. This endpoint intends to allow the complaint owner or an admin. The current owner check may reject non-admin users because the owner is populated in the response query.

Returns `{ "message": "Complaints retrieved successfully", "success": true, "data": { ... } }`.

## Update a complaint

**PATCH** `/api/complaint-reports/:id`

Send as `multipart/form-data`. At least one field or file is required.

| Field | Type | Notes |
| --- | --- | --- |
| `locationId` | string | Optional Location ID. |
| `description` | string | Optional, 10-1000 characters. |
| `status` | string | Optional: `submitted`, `under_review`, `assigned`, `resolved`, `rejected`. |
| `image` | file | Optional replacement; one file maximum. |
| `video` | file | Optional replacement; one file maximum. |

Only the owner or an admin can update. Non-admin users can update only while the complaint is `submitted`. The current owner check may reject non-admin users because the owner is populated in the response query.

Returns `{ "message": "Complaint updated successfully", "success": true, "data": { ... } }`.

## Update complaint status

**PATCH** `/api/complaint-reports/:id/status`

Send JSON:

```json
{ "status": "under_review" }
```

Allowed values: `submitted`, `under_review`, `assigned`, `resolved`, `rejected`. Admin only.

Returns `{ "message": "Complaint status updated successfully", "success": true, "data": { ... } }`.

## Delete a complaint

**DELETE** `/api/complaint-reports/:id`

No request body. Only the owner or an admin can delete. The current owner check may reject non-admin users because the owner is populated in the response query. Delete marks the complaint as deleted (`isDeleted: true`), but current API queries may still return marked records.

Returns `{ "message": "Complaint deleted successfully", "success": true }`.

## Errors

Errors return `{ "success": false, "message": "..." }`. Common statuses: `400` for invalid input or an invalid ID, `403` for missing login or denied access, and `404` when the complaint does not exist.
