# College Course Enrollment System

## Overview

A REST API built using NestJS and TypeORM for managing college courses, students, and enrollments.

## Tech Stack

* NestJS
* TypeScript
* TypeORM
* MySQL (XAMPP)
* JWT Authentication
* Swagger
* class-validator

## Features

* Admin Authentication
* JWT Authorization
* Student Management
* Course Management
* Enrollment Management
* Duplicate Enrollment Prevention
* Course Capacity Validation
* Swagger API Documentation

## Setup

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file using `.env.example`.

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=college_enrollment

JWT_SECRET=your_jwt_secret
```

### Run Application

```bash
npm run start:dev
```

## Swagger Documentation

Open:

```text
http://localhost:3000/docs
```

## Business Rules Implemented

### Duplicate Enrollment Prevention

A student cannot enroll in the same course more than once.

### Course Capacity Validation

Enrollment is blocked when a course reaches its maximum capacity.

## Authentication

JWT-based authentication is implemented for protected endpoints.

## Author

Drashti D. Ruparelia
