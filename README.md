# Capstone Node Backend

A robust NestJS backend application built with TypeScript, providing a scalable and maintainable API solution.

## 🚀 Features

- **Framework**: NestJS with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication
- **Validation**: Class-validator and class-transformer
- **Documentation**: Swagger/OpenAPI integration
- **Testing**: Jest testing framework
- **Code Quality**: ESLint and Prettier
- **Environment**: Configurable environment variables

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd capstone-node-backend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
# Database
DATABASE_URL=mongodb://localhost:27017/capstone-db

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# Server
PORT=3000
NODE_ENV=development

# Other configurations
API_PREFIX=api/v1
```

## 🚀 Running the Application

### Development Mode
```bash
npm run start:dev
# or
yarn start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
# or
yarn build
yarn start:prod
```

### Debug Mode
```bash
npm run start:debug
# or
yarn start:debug
```

## 📚 API Documentation

Once the application is running, you can access the Swagger documentation at:
- **Development**: `http://localhost:3000/api/docs`
- **Production**: `http://your-domain.com/api/docs`

## 🧪 Testing

### Unit Tests
```bash
npm run test
# or
yarn test
```

### E2E Tests
```bash
npm run test:e2e
# or
yarn test:e2e
```

### Test Coverage
```bash
npm run test:cov
# or
yarn test:cov
```

## 📁 Project Structure

```
src/
├── auth/                 # Authentication module
├── users/                # User management module
├── common/               # Shared utilities and decorators
├── config/               # Configuration files
├── database/             # Database configuration and models
├── guards/               # Route guards
├── interceptors/         # Request/response interceptors
├── pipes/                # Validation pipes
├── decorators/           # Custom decorators
├── filters/              # Exception filters
├── middleware/           # Custom middleware
├── app.module.ts         # Root application module
├── main.ts               # Application entry point
└── app.controller.ts     # Root controller
```

## 🔧 Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run start:prod` - Start in production mode
- `npm run build` - Build the application
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests
- `npm run test:cov` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🌍 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `DATABASE_URL` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT secret key | Required |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` |
| `API_PREFIX` | API route prefix | `api/v1` |

## 🔐 Authentication

This application uses JWT-based authentication. To access protected routes:

1. Register a new user or login
2. Use the returned JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

If you have any questions or need help, please:

1. Check the [Issues](https://github.com/your-username/capstone-node-backend/issues) page
2. Create a new issue if your problem isn't already reported
3. Contact the development team

## 🔗 Useful Links

- [NestJS Documentation](https://docs.nestjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

**Happy Coding! 🎉**
