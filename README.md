# Secure Vault API

A secure, scalable file storage backend service built with Node.js, Express, TypeScript, and MongoDB. It features JWT authentication, robust request validation, structured layered architecture, and seamless file uploads using AWS S3.

![App Screenshot Placeholder](https://media.cleanshot.cloud/media/150297/kvfdzV8J8MR66keICyAWrCnSI1uCvnU262nfBL0E.jpeg?Expires=1773074363&Signature=lWSfXrIheDro~xpNSJ22gMue8SogDPLyarSqbBHs1oHvQdaWjWLYNN1KU8UEhCN2-Yl6cqo~FG5b9fttq2L3K~UraA4op97VGaX3mwYEgf0pxOyGpJUVdiCgrH8FdQQCRyL7k1VbstMcimwO9ogFmnEJ4-hzutfwcplR5Dxy86mx5kJ~Zu3sdobboGKPYTwGFPpDhhMlxiPZqvAlCoV14tBCdBwfF-g1N6KZjabv0SWm01o6c~uvEImDj9Q3URtQiWs6z0DrPF4nqO1K8wEjqwA~mri~kFSOxPGVvw4kJ2VIvGyBzYFRFH-VBLTP-Py8ZYx78EGnbGZ354VskWe2vg__&Key-Pair-Id=K269JMAT9ZF4GZ)

## Features
- **User Authentication**: Secure JWT-based authentication with refresh token rotation and secure HTTP-only cookies.
- **Cloud Storage**: Upload, retrieve, and generate pre-signed URLs securely via AWS S3.
- **Data Validation**: Strict runtime schema validation using Zod.
- **Layered Architecture**: Clean separation of concerns (Controllers → Services → Repositories).
- **TypeScript & Aliases**: Strongly typed environment with production-ready path aliases (`@/*`).
- **Media Processing**: Asynchronous image processing and resizing using Sharp.

## Tech Stack
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB & Mongoose
- **Cloud infrastructure**: AWS SDK v3 (S3)
- **Validation**: Zod
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs
- **File Handling**: Multer & Sharp
- **Package Manager**: pnpm

## Project Structure
```text
src/
├── config/       # Environment variables & cloud configuration
├── controllers/  # Request handlers, formatting, and HTTP flow
├── middlewares/  # Express middlewares (Auth guard, Error handling)
├── models/       # Mongoose schemas & generic interfaces
├── repositories/ # Direct database interaction layer
├── routes/       # API route definitions
├── services/     # Core business logic processing
├── types/        # Global TypeScript types & interface declarations
├── utils/        # Reusable helper functions
└── validators/   # Zod validation schemas
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- [pnpm](https://pnpm.io/)
- MongoDB database (local or cloud)
- AWS Account with S3 Bucket configured (IAM user with S3 permissions)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd SecureVault
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and define the following variables:
   ```env
   # Application
   PORT=3000
   NODE_ENV=development

   # Database
   MONGO_URI=mongodb://localhost:27017/secure-vault

   # Authentication
   JWT_SECRET=your_jwt_secret_key
   JWT_REFRESH_SECRET=your_jwt_refresh_secret_key

   # AWS S3 Configuration
   AWS_REGION=your_aws_region
   AWS_ACCESS_KEY_ID=your_aws_access_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret_key
   AWS_S3_BUCKET_NAME=your_bucket_name
   ```

### Running the Application

**Development Mode:**
```bash
pnpm run dev
```
Starts the server with live reloading, automated path alias resolution, and transpile-only optimized speed.

**Production Build:**
```bash
pnpm run build
pnpm run start
```
Compiles TypeScript into highly optimized JavaScript, seamlessly replaces module aliases via `tsc-alias`, and serves via the Node.js production runtime.

## Coding Architecture Guidelines
This project adheres to strict MERN + TypeScript conventions:
- **Clean Structure**: Layered RESTful pattern using singleton exported class instances for Controllers and Services.
- **No Business Logic in Controllers**: Controllers strictly handle network IO; all logical execution lives exclusively inside the `services/` layer.
- **Universal Validation**: Every payload is type-guarded and validated by Zod at the route level.
- **Centralized Errors**: Every controller method is wrapped to safely pass downstream errors via `next(err)` to the global error handler.
- **Standardized Responses**: Responses consist of the shape `{ success: boolean, message: string, data?: any }`.
