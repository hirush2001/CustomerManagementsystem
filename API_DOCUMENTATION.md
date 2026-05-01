# Customer Management System - API Documentation

## Base URL
```
http://localhost:8080/api
```

---

## Customers API

### 1. Create Customer
**Endpoint:** `POST /customers`

**Request Body:**
```json
{
  "name": "John Doe",
  "dob": "1990-01-15",
  "nic": "123456789V",
  "mobileNumbers": ["0712345678", "0787654321"],
  "addresses": [
    {
      "addressLine1": "123 Main Street",
      "addressLine2": "Apt 456",
      "cityId": 1,
      "countryId": 1
    }
  ],
  "familyMemberIds": [2, 3]
}
```

**Response (201 Created):**
```json
{
  "id": 5,
  "name": "John Doe",
  "dob": "1990-01-15",
  "nic": "123456789V",
  "mobileNumbers": ["0712345678", "0787654321"],
  "addresses": [
    {
      "addressLine1": "123 Main Street",
      "addressLine2": "Apt 456",
      "cityId": 1,
      "countryId": 1
    }
  ],
  "familyMemberIds": [2, 3]
}
```

**Status Codes:**
- `200`: Success
- `400`: Invalid request
- `409`: NIC already exists

---

### 2. Get All Customers
**Endpoint:** `GET /customers`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "dob": "1990-01-15",
    "nic": "123456789V",
    "mobileNumbers": ["0712345678"],
    "addresses": [],
    "familyMembers": []
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "dob": "1995-05-20",
    "nic": "987654321V",
    "mobileNumbers": [],
    "addresses": [],
    "familyMembers": []
  }
]
```

---

### 3. Get Single Customer
**Endpoint:** `GET /customers/{id}`

**Example:** `GET /customers/1`

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Doe",
  "dob": "1990-01-15",
  "nic": "123456789V",
  "mobileNumbers": ["0712345678", "0787654321"],
  "addresses": [
    {
      "addressLine1": "123 Main Street",
      "addressLine2": "Apt 456",
      "cityId": 1,
      "countryId": 1
    }
  ],
  "familyMemberIds": [2, 3]
}
```

**Status Codes:**
- `200`: Success
- `404`: Customer not found

---

### 4. Update Customer
**Endpoint:** `PUT /customers/{id}`

**Example:** `PUT /customers/1`

**Request Body:**
```json
{
  "id": 1,
  "name": "John Doe Updated",
  "dob": "1990-01-15",
  "nic": "123456789V",
  "mobileNumbers": ["0712345678"],
  "addresses": [],
  "familyMemberIds": []
}
```

**Response (200 OK):** Same as Create response

**Status Codes:**
- `200`: Success
- `400`: Invalid request
- `404`: Customer not found

---

### 5. Delete Customer
**Endpoint:** `DELETE /customers/{id}`

**Example:** `DELETE /customers/1`

**Response (200 OK):**
```json
"Customer deleted successfully"
```

**Status Codes:**
- `200`: Success
- `404`: Customer not found

---

### 6. Bulk Upload Customers
**Endpoint:** `POST /customers/bulk`

**Request Type:** `multipart/form-data`

**Parameters:**
- `file` (required): Excel file (.xlsx or .xls)

**Excel File Format:**
```
Row 1: John Doe        | 1990-01-15 | 123456789V
Row 2: Jane Smith      | 1995-05-20 | 987654321V
Row 3: Mike Johnson    | 1988-03-10 | 456789123V
```

**Response (200 OK):**
```json
"Bulk upload started successfully in background."
```

**Notes:**
- Processing happens asynchronously
- Optimal batch size: 1000 records
- Duplicate NICs will fail silently or trigger database constraint
- Date format must be: YYYY-MM-DD

---

## Master Data API

### 1. Get All Countries
**Endpoint:** `GET /countries`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Sri Lanka"
  },
  {
    "id": 2,
    "name": "India"
  },
  {
    "id": 3,
    "name": "USA"
  },
  {
    "id": 4,
    "name": "UK"
  }
]
```

---

### 2. Get Cities by Country
**Endpoint:** `GET /countries/{countryId}/cities`

**Example:** `GET /countries/1/cities`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Colombo",
    "countryId": 1
  },
  {
    "id": 2,
    "name": "Kandy",
    "countryId": 1
  },
  {
    "id": 3,
    "name": "Galle",
    "countryId": 1
  }
]
```

**Status Codes:**
- `200`: Success
- `404`: Country not found

---

### 3. Get All Cities
**Endpoint:** `GET /master/cities`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Colombo",
    "countryId": 1
  },
  {
    "id": 2,
    "name": "Kandy",
    "countryId": 1
  },
  {
    "id": 4,
    "name": "Mumbai",
    "countryId": 2
  }
]
```

---

## Data Models

### Customer
```typescript
{
  id: Long,                    // Auto-generated
  name: String,                // Required, not null
  dob: LocalDate,              // Required, not null (YYYY-MM-DD)
  nic: String,                 // Required, unique, not null
  mobileNumbers: List<String>, // Optional
  addresses: List<Address>,    // Optional
  familyMemberIds: List<Long>  // Optional
}
```

### Address
```typescript
{
  addressLine1: String,  // Required
  addressLine2: String,  // Optional
  cityId: Long,         // Required (references City)
  countryId: Long       // Required (derived from City.country)
}
```

### Country
```typescript
{
  id: Long,
  name: String  // Unique
}
```

### City
```typescript
{
  id: Long,
  name: String,
  countryId: Long  // Foreign key to Country
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid customer data",
  "errors": {
    "name": "Name is required"
  }
}
```

### 404 Not Found
```json
{
  "message": "Customer not found with ID: 999"
}
```

### 409 Conflict (NIC Duplicate)
```json
{
  "message": "Customer with NIC '123456789V' already exists"
}
```

### 500 Internal Server Error
```json
{
  "message": "An error occurred while processing your request"
}
```

---

## Curl Examples

### Create Customer
```bash
curl -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "dob": "1990-01-15",
    "nic": "123456789V",
    "mobileNumbers": ["0712345678"],
    "addresses": [],
    "familyMemberIds": []
  }'
```

### Get Customer
```bash
curl -X GET http://localhost:8080/api/customers/1
```

### Update Customer
```bash
curl -X PUT http://localhost:8080/api/customers/1 \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "name": "John Doe Updated",
    "dob": "1990-01-15",
    "nic": "123456789V",
    "mobileNumbers": ["0712345678", "0799999999"],
    "addresses": [],
    "familyMemberIds": []
  }'
```

### Delete Customer
```bash
curl -X DELETE http://localhost:8080/api/customers/1
```

### Get Countries
```bash
curl -X GET http://localhost:8080/api/countries
```

### Get Cities for Country
```bash
curl -X GET http://localhost:8080/api/countries/1/cities
```

### Bulk Upload
```bash
curl -X POST http://localhost:8080/api/customers/bulk \
  -F "file=@customers.xlsx"
```

---

## Response Headers

All responses include:
```
Content-Type: application/json
Access-Control-Allow-Origin: *
```

---

## Rate Limiting

Currently no rate limiting implemented. Production deployment should consider:
- Max 100 requests per minute per IP
- Max file size for bulk upload: 10MB
- Max records per bulk upload: 10,000

---

## Performance Notes

1. **Bulk Upload**: Async processing with batch size of 1000
2. **City Lookup**: Indexed by country_id for fast filtering
3. **Customer List**: Returns all customers, pagination not implemented
4. **Family Members**: Many-to-many relationship, efficient querying
5. **Addresses**: Cascade delete enabled, orphan removal enabled

---

## CORS Configuration

API allows requests from:
- All origins (`*`) - set via `@CrossOrigin(origins = "*")`

For production, restrict to specific domains.
