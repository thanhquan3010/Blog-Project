@echo off
echo ========================================
echo Starting IT Blog Frontend
echo ========================================
echo.

cd blog-frontend

echo Installing dependencies if needed...
if not exist "node_modules" (
    echo Installing npm packages...
    call npm install
)

echo.
echo Starting Next.js development server...
call npm run dev

pause
