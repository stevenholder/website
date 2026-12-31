# Static Personal Website
This is my personal webiste that I intend to host locally in a local kubernetes cluster

## Architecture
Static site using the Eleventy (11ty) static site generator project.


## Development
- needs node version 18 or newer but we prefer the latest version of node
- use `npm` and run `npm install` to install dependencies
- use `npx @11ty/eleventy --serve` and the site will start running


## Deployment
- the publish command is `npx @11ty/eleventy` which will complie the blog to the _site folder

## CI / Images
- Images are built and pushed by `.github/workflows/build-and-deploy.yml` to GHCR (`ghcr.io/stevenholder/website`), tagged with the commit SHA and `latest`.
- The workflow builds/pushes in one job and deploys in a second. The kube API is only reachable from the LAN (`panda1` = 192.168.1.163), not over Tailscale, so the deploy job SSHes to `ginkgo` (a Tailscale peer on the LAN), uploads the kubeconfig + manifests, and runs `kubectl` there. The `KUBECONFIG` and `GINKGO_SSH_KEY` repository secrets are required. The `ghcr` pull secret in the `website` namespace must grant `read:packages`.
- Do not use Gitea (`git.stevenholder.info`) or `.gitea/workflows/` anymore.

## Kubernetes
- Ingress is a standard `networking.k8s.io/v1` Ingress with `ingressClassName: traefik`; do not use Traefik CRDs (`IngressRoute`) unless the cluster has the Traefik CRDs installed.
- HTTP only for now: the Ingress has no `tls:` block and no cert-manager issuer exists on this cluster. Do not add TLS until Traefik ACME or cert-manager is configured.
- The service is `ClusterIP` only; Traefik routes to it via the Ingress. Do not use `LoadBalancer` for this site.
- Deploy order: `deploy/namespace.yaml`, `deploy/deployment.yaml` (envsubst `CONTAINER_IMAGE`), `deploy/service.yaml`, `deploy/ingress.yaml`.

## Commits
- Use Conventional Commits, always: `type(scope): subject`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`, `build`, `perf`, `revert`
- Subject: imperative, lowercase, no trailing period, ≤ 72 chars
- Examples: `feat(posts): add RSS feed`, `fix(css): correct header alignment`, `docs: update deployment notes`
- Enforced by husky `commit-msg` hook via commitlint (`@commitlint/config-conventional`); non-conventional messages are rejected locally before the commit lands.
