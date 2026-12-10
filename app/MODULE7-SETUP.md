# Travlr Getaways - Module Seven Setup

## Prerequisites

- Node.js and npm
- MongoDB
- Angular CLI

## Backend Setup

1. Open a terminal in the application directory.
2. Install dependencies:

   npm install

3. Generate a private JWT secret:

   node -e "require('fs').writeFileSync('.env', 'JWT_SECRET=' + require('crypto').randomBytes(64).toString('hex'))"

   Only run this command if a .env file does not already exist.

4. Ensure MongoDB is running.
5. Start the backend:

   node app.js

## Angular Frontend Setup

1. Open a separate terminal.
2. Navigate to app_admin.
3. Install dependencies:

   npm install

4. Start the Angular application:

   npx ng serve

5. Open http://localhost:4200.

## User Registration

Use Postman to send a POST request to:

http://localhost:3000/api/register

Provide the following fields using x-www-form-urlencoded:

- name
- email
- password

Use the registered credentials to log in to the Angular
administrative application.

## Testing Results

- Angular test files: 13/13 passed
- Angular unit tests: 30/30 passed
- Frontend dependency vulnerabilities: 0
- Backend dependency vulnerabilities: 1 moderate (hbs)
- JWT authentication and protected API endpoints tested
- Authenticated trip creation, editing, and deletion tested

The existing hbs vulnerability has no available fix and
is retained for course compatibility.

## Security

The private .env file is excluded from version control.
The .env.example file provides a configuration template.

This application is intended for academic use and is not
production-ready.