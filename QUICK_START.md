# Quick Start Guide

## Prerequisites Check ✓

- ✅ Java 17 - Installed
- ✅ Maven 3.9.9 - Installed
- ✅ Node.js & npm - Installed
- ❌ Docker - **Not installed** (Optional but recommended)

## Steps to Run the Project

### Step 1: Install Docker Desktop (Recommended)

**Download Docker Desktop for Windows:**
https://www.docker.com/products/docker-desktop/

After installation:
1. Restart your computer
2. Open Docker Desktop and ensure it's running

### Step 2: Start the Database Services

Once Docker is installed, run:

```bash
cd blog-backend
docker compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379

**Alternative (Without Docker):**
- Install PostgreSQL 15+ manually
- Install Redis 7+ manually
- Configure them according to `blog-backend/src/main/resources/application.yaml`

### Step 3: Start the Backend

**Option A: Using the batch file**
```bash
# From the Blog-Project directory
start-backend.bat
```

**Option B: Manual start**
```bash
cd blog-backend
mvn spring-boot:run
```

Wait for the message: "Started BlogApplication in X seconds"

The backend will be available at:
- API: http://localhost:8080/api
- Swagger UI: http://localhost:8080/api/swagger-ui.html

### Step 4: Start the Frontend

**The frontend is already running!** 🎉

You can access it at: **http://localhost:3000**

If you need to restart it:

**Option A: Using the batch file**
```bash
# From the Blog-Project directory
start-frontend.bat
```

**Option B: Manual start**
```bash
cd blog-frontend
npm run dev
```

## First Time Setup

### Create an Admin User

1. Open http://localhost:3000/register
2. Register a new user
3. Connect to PostgreSQL and run:
   ```sql
   UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
   ```

**Using psql:**
```bash
docker exec -it blog_postgres psql -U admin -d blog_db

-- Inside psql:
UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
\q
```

## Verify Everything is Running

Check the following URLs:

1. ✅ Frontend: http://localhost:3000
2. ⏳ Backend API: http://localhost:8080/api/posts
3. ⏳ Swagger Docs: http://localhost:8080/api/swagger-ui.html

## Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running: `docker ps`
- Check logs: `docker logs blog_postgres`
- Verify port 8080 is not in use

### Frontend errors
- Clear .next folder: `rm -rf blog-frontend/.next`
- Reinstall dependencies: `cd blog-frontend && npm install`
- Check .env.local exists with correct API URL

### Database connection errors
- Verify Docker containers are running: `docker ps`
- Check credentials in application.yaml match your setup
- Try restarting containers: `docker compose restart`

## Stop the Services

**Stop Frontend:** Press `Ctrl+C` in the terminal

**Stop Backend:** Press `Ctrl+C` in the terminal

**Stop Docker Services:**
```bash
cd blog-backend
docker compose down
```

## Development Workflow

1. Make code changes
2. Frontend: Hot reload automatic
3. Backend: Restart with `mvn spring-boot:run`
4. Test changes in browser

## Next Steps

Once everything is running:

1. Register a user and set them as admin
2. Create your first blog post
3. Test the comment system
4. Explore the API documentation
5. Customize the styling and features

Enjoy building your blog! 🚀
