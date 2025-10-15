# F1 Dashboard - Docker Edition

# Build the image
docker build -t f1-dashboard:latest .

# Run with Docker
docker run -d -p 3000:80 --name f1-dashboard f1-dashboard:latest

# Run with Docker Compose (recommended)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# Access the dashboard
# Open http://localhost:3000
