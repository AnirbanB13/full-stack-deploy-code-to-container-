# Kubernetes deployment

This setup deploys the React client and Express server into one namespace:

- Namespace: `fullstack-app`
- Client image: `fullstack-client:latest`
- Server image: `fullstack-server:latest`
- Ingress host: `fullstack.local`

## Build images

For a local Kubernetes cluster that can use your local Docker daemon:

```sh
docker build -t fullstack-server:latest ./server
docker build -t fullstack-client:latest ./client
```

For a remote cluster, tag and push both images to your registry, then update the
`image` fields in `client.yaml` and `server.yaml`.

## Deploy

```sh
kubectl apply -k k8s
kubectl get pods -n fullstack-app
kubectl get ingress -n fullstack-app
```

The Ingress expects an NGINX ingress controller. For local testing, point
`fullstack.local` to the ingress address in your hosts file.

## Test

```sh
curl http://fullstack.local/api/message
```

Then open:

```text
http://fullstack.local
```
