@echo off
chcp 65001 >nul
title Tinh yeu cua GenZ - Tap 1 (PC)
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo Dang build ban phat hanh lan dau...
  call npm.cmd run build
)
node server.mjs --open
pause
