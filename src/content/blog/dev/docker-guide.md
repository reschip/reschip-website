---
title: "Getting Started with Docker"
slug: "docker"
description: "Learn from scratch how to install and use Docker in your projects, with practical examples and a step-by-step guide."
pubDate: "2025-01-22"
draft: false
readingTime: "8 min"
author: "Andrés Cruz"
folder: "dev"
---

## What is Docker?

Docker is a platform that lets you **package**, **distribute**, and **run** applications in lightweight, portable containers. Think of it as a box that includes your app and _everything_ it needs to work, regardless of where you open it.

> The key difference between a Docker container and a virtual machine is that containers share the host operating system's kernel, making them much lighter and faster to start.

## Advantages

- **Isolation** — Each container runs independently, with no conflicts between apps.
- **Portability** — "Works on my machine" is no longer an excuse.
- **Efficiency** — Uses fewer resources than VMs and starts in milliseconds.
- **Scalability** — Ideal for microservices and distributed architectures.

---

## Installation on Ubuntu/Debian

First, update the system and add the official repository:

```bash
# 1. Update and install dependencies
sudo apt update && sudo apt upgrade -y
sudo apt install -y ca-certificates curl gnupg

# 2. Add Docker's official GPG key
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
  | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# 3. Add the repository
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 4. Install Docker Engine
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Verify the installation:

```bash
docker --version
# Docker version 26.x.x, build ...
```

---

## Your first container

```bash
# Run the classic Docker "Hello, World!"
docker run hello-world

# Run an Nginx server in the background, mapping port 8080
docker run -d -p 8080:80 --name my-nginx nginx

# List running containers
docker ps
```

---

## Basic Dockerfile

A `Dockerfile` defines the recipe for building your image. Here's an example for a Python app:

```dockerfile
# Base image
FROM python:3.12-slim

# Working directory inside the container
WORKDIR /app

# Copy requirements and install dependencies (cached layer)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the source code
COPY . .

# Port exposed by the app
EXPOSE 8000

# Default command
CMD ["python", "main.py"]
```

Build and run it like this:

```bash
docker build -t my-app:latest .
docker run -p 8000:8000 my-app:latest
```

---

## Docker Compose

For multi-service apps (e.g. app + database), use `docker-compose.yml`:

```yaml
version: "3.9"

services:
  web:
    build: .
    ports:
      - "8000:8000"
    depends_on:
      - db
    environment:
      DATABASE_URL: postgresql://user:pass@db:5432/mydb

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: mydb
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

```bash
# Start all services in the background
docker compose up -d

# Stream logs from all services
docker compose logs -f

# Stop and remove containers (volume data persists)
docker compose down
```

---

## Resource constraints

A common question: *how many containers can a host support?*

If each container $i$ consumes $m_i$ MB of RAM and the host has $M$ MB available, the memory constraint is:

$$
\sum_{i=1}^{n} m_i \leq M
$$

And if each container also consumes $c_i$ CPU units and the host has $C$ cores (with hyperthreading):

$$
\sum_{i=1}^{n} c_i \leq C \cdot \text{overcommit\_ratio}
$$

In practice, Docker allows a CPU `overcommit_ratio` from `1.0` to `4.0` depending on the workload, because containers rarely use 100% of their quota simultaneously.

---

## Essential commands reference

| Command | Description |
|---|---|
| `docker ps` | List running containers |
| `docker ps -a` | List all containers (including stopped) |
| `docker images` | List local images |
| `docker stop <id>` | Stop a container |
| `docker rm <id>` | Remove a container |
| `docker rmi <id>` | Remove an image |
| `docker exec -it <id> bash` | Open a shell inside a container |
| `docker logs -f <id>` | Stream container logs |
| `docker system prune` | Clean up unused resources |

---

That covers the basics to start dockerizing any project. In the next post, we'll look at publishing images to Docker Hub and setting up CI/CD pipelines with GitHub Actions.
