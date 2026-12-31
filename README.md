# Stevenholder.info

Personal website built with Eleventy static site generator.

## Deployment to Kubernetes

### Prerequisites
- Kubernetes cluster
- kubectl configured
- Docker image built and pushed to a registry

### Build and Deploy

1. Build the Docker image:
```bash
docker build -f deploy/Dockerfile -t stevenholder/stevenholder.info:latest .
```

2. Push to your container registry:
```bash
docker push stevenholder/stevenholder.info:latest
```

3. Deploy to Kubernetes (requires a Traefik IngressClass named `traefik`; HTTP
   only for now — no TLS issuer is configured on this cluster):
```bash
kubectl apply -f deploy/namespace.yaml
envsubst < deploy/deployment.yaml | kubectl apply -f -
kubectl apply -f deploy/service.yaml
kubectl apply -f deploy/ingress.yaml
```

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Serve locally:
```bash
npm run serve
```

3. Build for production:
```bash
npm run build
```