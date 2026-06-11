# Script para conectar o repositório local ao GitHub e fazer push
# Repositório: https://github.com/Nailehts/coopstar.git

$REPO_URL = "https://github.com/fabiotoniati/coopstar-2604.git"
$BRANCH = "master"

Write-Host "=== Conectando ao repositório remoto ===" -ForegroundColor Cyan

# Adiciona o remote origin
git remote add origin $REPO_URL

# Renomeia branch master para main (padrão GitHub)
git branch -M main

# Primeiro push
Write-Host "Fazendo push para $REPO_URL ..." -ForegroundColor Yellow
git push -u origin main

Write-Host "=== Concluído! ===" -ForegroundColor Green
Write-Host "Repositório: $REPO_URL"
