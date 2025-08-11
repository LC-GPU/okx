@echo off
echo 启动OKX交易所后端接口...
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到Node.js，请先安装Node.js
    pause
    exit /b 1
)

REM 检查是否已安装依赖
if not exist "node_modules" (
    echo 正在安装依赖包...
    npm install
    if %errorlevel% neq 0 (
        echo 错误: 依赖安装失败
        pause
        exit /b 1
    )
)

REM 检查环境变量文件
if not exist ".env" (
    echo 警告: 未找到.env文件，请复制env.example为.env并配置您的API密钥
    echo.
    if exist "env.example" (
        copy "env.example" ".env"
        echo 已创建.env文件，请编辑该文件并填入您的OKX API凭据
    )
    echo.
    pause
)

echo 启动服务器...
echo 访问 http://localhost:3000/health 检查服务状态
echo 访问 http://localhost:3000/api 查看API文档
echo.
echo 按 Ctrl+C 停止服务器
echo.

npm run dev
