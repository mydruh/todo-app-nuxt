# Docker usage

This project includes a Dockerfile and a docker-compose.yml for running the Nuxt app in a container.

Build and run (production preview):

```powershell
# build image and run (foreground)
docker-compose up --build

# build and run detached
docker-compose up -d --build

# view logs
docker-compose logs -f

# stop and remove containers
docker-compose down
```

Notes:
- The container runs `npm run preview` and binds to 0.0.0.0:3000. The compose file maps it to host port 3000.
- If you change dependencies, re-run `docker-compose up --build` to rebuild the image.
- For local development with live-reload you can either run `npm run dev` locally or create a separate dev compose override that mounts the source as a volume and runs `npm run dev -- --host 0.0.0.0`.

Troubleshooting:
- If the preview server fails to start, check the container logs and ensure the build stage succeeded.
- If files like `assets/css/main.css` are missing, confirm the repo root is correct and all files are copied into the image (the Dockerfile copies the entire workspace).
