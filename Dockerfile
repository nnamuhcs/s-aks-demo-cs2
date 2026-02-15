# Stage 1: Build Frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build Backend
FROM node:18-alpine AS backend-builder
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./

# Stage 3: Production Runner
FROM node:18-alpine
WORKDIR /app

# Copy Backend
COPY --from=backend-builder /app/backend ./backend

# Copy Frontend Build (Served by Backend or separate static server)
# For this demo, we'll run them as separate processes or just the backend serving the frontend
# Let's keep it simple: This container runs the backend API.
# Frontend would typically be a separate container or static files served by Nginx.
# For a "monolith" demo container:
COPY --from=frontend-builder /app/frontend/.next ./frontend/.next
COPY --from=frontend-builder /app/frontend/public ./frontend/public
COPY --from=frontend-builder /app/frontend/package.json ./frontend/package.json

EXPOSE 3000 3001

CMD ["sh", "-c", "cd backend && node index.js"]
