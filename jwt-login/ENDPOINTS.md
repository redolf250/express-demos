# JWT Login Endpoints Documentation

This document describes the endpoints available in the `jwt-login` service. The service supports two versions of authentication:
- **v1**: Token-based (Tokens passed in request/response body).
- **v2**: Cookie-based (Refresh tokens passed via HTTP-only cookies).

## Base URL
`http://localhost:9000`

---

## Authentication v1 (Token-based)

### 1. Login
- **Endpoint**: `POST /api/v1/login`
- **Description**: Authenticates a user and returns access and refresh tokens.
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "test"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "tokenType": "Bearer",
    "accessToken": "...",
    "refreshToken": "...",
    "timeStamp": "..."
  }
  ```
- **Flow Diagram**: [v1_login.mmd](./images/v1_login.mmd)

### 2. Refresh Token
- **Endpoint**: `POST /api/v1/refresh`
- **Description**: Rotates the refresh token and provides a new access token.
- **Request Body**:
  ```json
  {
    "refreshToken": "..."
  }
  ```
- **Response**: `200 OK`
- **Flow Diagram**: [v1_refresh.mmd](./images/v1_refresh.mmd)

### 3. Logout
- **Endpoint**: `POST /api/v1/logout`
- **Description**: Invalidates the refresh token by removing it from the session store.
- **Request Body**:
  ```json
  {
    "refreshToken": "..."
  }
  ```
- **Response**: `200 OK`
- **Flow Diagram**: [v1_logout.mmd](./images/v1_logout.mmd)

---

## Authentication v2 (Cookie-based)

### 1. Login
- **Endpoint**: `POST /api/v2/login`
- **Description**: Authenticates a user, sets an HTTP-only cookie with the refresh token, and returns an access token.
- **Request Body**: Same as v1.
- **Response**: `200 OK` (Refresh token is in `Set-Cookie` header).
- **Flow Diagram**: [v2_login.mmd](./images/v2_login.mmd)

### 2. Refresh Token
- **Endpoint**: `POST /api/v2/refresh`
- **Description**: Rotates the refresh token (via cookies) and returns a new access token.
- **Request**: Cookie `refreshToken` must be present.
- **Response**: `200 OK` (New refresh token in `Set-Cookie`).
- **Flow Diagram**: [v2_refresh.mmd](./images/v2_refresh.mmd)

### 3. Logout
- **Endpoint**: `POST /api/v2/logout`
- **Description**: Clears the refresh token cookie and removes it from the session store.
- **Response**: `200 OK`
- **Flow Diagram**: [v2_logout.mmd](./images/v2_logout.mmd)

---

## Protected Endpoints

### 1. Profile
- **Endpoint**: `GET /api/v1/profile`
- **Description**: Returns the authenticated user's profile.
- **Headers**: `Authorization: Bearer <accessToken>`
- **Response**: `200 OK`
- **Flow Diagram**: [profile.mmd](./images/profile.mmd)
