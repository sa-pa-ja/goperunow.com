Remove-Item -Recurse -Force .\backend\dist
Copy-Item -Recurse -Force .\dist .\backend\dist


gcloud builds submit --tag gcr.io/gpn-web-01/backend:latest backend
kubectl rollout restart deployment gpn-deployment