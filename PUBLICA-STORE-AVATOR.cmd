@echo off
cd /d "%~dp0"
where npx >nul 2>nul
if errorlevel 1 (
  echo Instaleaza Node.js 24 LTS, apoi redeschide fisierul.
  pause
  exit /b 1
)
echo Intra in contul Cloudflare unde ai creat baza store-avator.
call npx --yes wrangler@4 login
if errorlevel 1 goto failed
node build.mjs
if errorlevel 1 goto failed
call npx --yes wrangler@4 d1 migrations apply store-avator --remote
if errorlevel 1 goto failed
echo Introdu o parola noua de administrator in promptul Wrangler.
call npx --yes wrangler@4 secret put AVATOR_ADMIN_KEY
if errorlevel 1 goto failed
call npx --yes wrangler@4 deploy
if errorlevel 1 goto failed
echo Publicare terminata. Copiaza adresa afisata de Cloudflare.
pause
exit /b 0
:failed
echo Publicarea s-a oprit. Copiaza mesajul de eroare, fara parole sau tokenuri.
pause
exit /b 1
