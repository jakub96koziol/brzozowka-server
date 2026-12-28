$ErrorActionPreference = "Stop"

Write-Host "Building Docker image..."
docker build -t home-measurement-app .

Write-Host "Tagging image..."
docker tag home-measurement-app kuba9612/home-measurement-app

Write-Host "Logging in to Docker Hub..."
docker login

Write-Host "Pushing image to Docker Hub..."
docker push kuba9612/home-measurement-app:latest
