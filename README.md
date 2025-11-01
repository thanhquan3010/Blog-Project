# IT Blog - Full Stack Application

A full-stack personal IT blog built with **React**, **Next.js 14**, and **Java Spring Boot**. This application features a modern, responsive UI with user authentication, blog post management, commenting system, and an admin dashboard.

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Query (@tanstack/react-query)** - Server state management
- **Zustand** - Client state management
- **Axios** - HTTP client
- **React Markdown** - Markdown rendering

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.x** - Application framework
- **Spring Security** - Authentication & authorization with JWT
- **Spring Data JPA** - Database access
- **PostgreSQL** - Primary database
- **Redis** - Caching layer
- **Lombok** - Reduce boilerplate code
- **MapStruct** - DTO mapping
- **SpringDoc OpenAPI** - API documentation

## Features

- User authentication and authorization (JWT-based)
- Role-based access control (Admin/User)
- Create, read, update, and delete blog posts
- Markdown support for post content
- Post categories and tags
- Comment system with approval workflow
- Search and filter posts
- Responsive design
- Admin dashboard for content management
- API documentation with Swagger UI

## Project Structure

```
Blog-Project/
├── blog-backend/          # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/blog/
│   │       │   ├── config/          # Configuration classes
│   │       │   ├── controller/      # REST controllers
│   │       │   ├── dto/             # Data Transfer Objects
│   │       │   ├── entity/          # JPA entities
│   │       │   ├── exception/       # Exception handling
│   │       │   ├── repository/      # Data repositories
│   │       │   ├── security/        # Security configuration
│   │       │   ├── service/         # Business logic
│   │       │   └── BlogApplication.java
│   │       └── resources/
│   │           └── application.yaml
│   ├── docker-compose.yaml
│   ├── Dockerfile
│   └── pom.xml
│
└── blog-frontend/         # Next.js frontend
    ├── app/               # Next.js App Router pages
    │   ├── (auth)/       # Authentication pages
    │   ├── admin/        # Admin pages
    │   ├── posts/        # Blog post pages
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/        # React components
    ├── lib/              # Utilities, API clients, hooks
    ├── types/            # TypeScript type definitions
    ├── .env.local
    ├── next.config.js
    ├── tailwind.config.ts
    └── package.json
```

## Getting Started

### Prerequisites

- **Java 17** or higher
- **Maven 3.8+**
- **Node.js 18+** and npm
- **Docker** and Docker Compose (optional, for database)

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd blog-backend
   ```

2. **Start PostgreSQL and Redis using Docker:**
   ```bash
   docker-compose up -d
   ```

3. **Configure application properties:**
   The default configuration in `application.yaml` connects to:
   - PostgreSQL: `localhost:5432/blog_db`
   - Redis: `localhost:6379`

   Update credentials if needed.

4. **Run the Spring Boot application:**
   ```bash
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

5. **Access API Documentation:**
   Open `http://localhost:8080/api/swagger-ui.html` in your browser

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd blog-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env.local` file (or copy from `.env.local.example`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8080/api
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:3000`

## Default Access

The application doesn't come with a default admin user. You'll need to:

1. Register a new user through the UI (`/register`)
2. Manually update the user's role to `ADMIN` in the database:
   ```sql
   UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Posts
- `GET /api/posts` - Get all published posts (paginated)
- `GET /api/posts/{slug}` - Get post by slug
- `GET /api/posts/search?keyword={keyword}` - Search posts
- `POST /api/posts` - Create post (Admin only)
- `PUT /api/posts/{id}` - Update post (Admin only)
- `DELETE /api/posts/{id}` - Delete post (Admin only)

### Comments
- `GET /api/comments/post/{postId}` - Get approved comments
- `POST /api/comments/post/{postId}` - Add comment (authenticated users)
- `PATCH /api/comments/{commentId}/approve` - Approve comment (Admin only)
- `DELETE /api/comments/{commentId}` - Delete comment (Admin only)

## Development

### Build for Production

**Backend:**
```bash
cd blog-backend
mvn clean package
java -jar target/*.jar
```

**Frontend:**
```bash
cd blog-frontend
npm run build
npm start
```

### Docker Deployment

Build and run the backend with Docker:
```bash
cd blog-backend
docker build -t blog-backend .
docker run -p 8080:8080 blog-backend
```

## Security Notes

- The JWT secret in `application.yaml` should be changed in production
- Use environment variables for sensitive configuration
- CORS is configured for `localhost:3000` by default
- All admin endpoints require `ROLE_ADMIN`
- Comment approval is required before comments are visible

## Features Roadmap

- [ ] Email notifications
- [ ] Social media integration
- [ ] Advanced search with Elasticsearch
- [ ] Post drafts with auto-save
- [ ] Image upload for posts
- [ ] User profiles
- [ ] Analytics dashboard

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please open an issue on the GitHub repository.
