# Lab 8 — Docker & Jenkins CD Pipeline

**Sinh viên:** Trịnh Văn Chinh · **MSSV:** dtc235180026

Repo này hiện thực ứng dụng Node.js, Docker multi-stage, Docker Compose (App + Redis + Nginx), Jenkinsfile CD sáu stage và workflow GitHub Actions để build/chạy kiểm chứng trên runner Linux. Máy cá nhân không cần cài Docker để xem kết quả CI.

## Chạy local

```powershell
docker compose up --build -d
docker compose ps
curl http://localhost/
curl http://localhost/health
curl http://localhost/api/visits
docker compose down
```

So sánh multi-stage với image cơ bản:

```powershell
docker build -t devops-lab8-app:1.0 .
docker build -f Dockerfile.fat -t devops-lab8-app:fat .
docker image ls devops-lab8-app
```

## Docker Hub

Workflow tự push hai tag `1.0` và `latest` khi repo được cấu hình Actions secrets `DOCKERHUB_USERNAME` và `DOCKERHUB_TOKEN` (Docker Hub access token). Nếu thiếu secrets, bước publish được ghi là **chưa chạy** trong `results/dockerhub.log` và screenshot tương ứng; repo không giả nhận đã push image.

## Jenkins CD

`Jenkinsfile` có đủ sáu stage: Checkout → Docker Build → Docker Scan (optional) → Push to Registry → Deploy Container → Verify Deploy. Trong Jenkins tạo credential kiểu username/password với ID `docker-hub-credentials_1`, đặt username Docker Hub đúng bằng `DOCKER_USER` trong Jenkinsfile, mount Docker socket vào Jenkins, cài Docker CLI/credentials/pipeline plugins, rồi tạo Pipeline from SCM trỏ tới repo này. CD cần một Jenkins instance và Docker Hub credential; workflow GitHub Actions không tự tuyên bố Jenkins đã deploy nếu chưa được cấu hình.

## Kết quả

Xem [báo cáo](BAO_CAO.md), [bảng CI vs CD](CI_VS_CD.md), log trong `results/` và bảy ảnh PNG trong `screenshots/`. Mỗi lần push, GitHub Actions chạy unit tests, build hai image, kiểm tra endpoint trực tiếp và qua Nginx/Compose; ảnh và log của lần chạy được lưu vào repo.
