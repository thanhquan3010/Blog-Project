@echo off
echo ========================================
echo Starting IT Blog Backend
echo ========================================
echo.

echo Checking if databases are running...
docker ps | findstr blog_postgres >nul 2>&1
if %errorlevel% neq 0 (
    echo Starting PostgreSQL and Redis with Docker...
    cd blog-backend
    docker compose up -d
    cd ..
    timeout /t 5 /nobreak >nul
)

echo.
echo Starting Spring Boot application...
cd blog-backend
call mvn spring-boot:run

pause
