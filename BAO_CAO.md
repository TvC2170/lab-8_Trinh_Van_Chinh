# Báo cáo Lab 8 — Phát hành liên tục với Docker và Jenkins

**Họ tên:** Trịnh Văn Chinh  
**Mã sinh viên:** dtc235180026

## Nội dung thực hiện

- Node.js API có `/`, `/health` và `/api/visits`; endpoint cuối dùng Redis để tăng bộ đếm.
- Dockerfile multi-stage, user runtime không phải root và healthcheck; `Dockerfile.fat` phục vụ so sánh.
- Docker Compose gồm App, Redis có healthcheck và Nginx reverse proxy.
- Jenkinsfile CD sáu stage theo yêu cầu: checkout, build, scan, push, deploy, verify.
- Workflow tự động build/test trên GitHub-hosted runner và chụp ảnh PNG bằng terminal ảo.

## Kết quả chạy

Log và screenshot trong thư mục `results/` và `screenshots/` được workflow tạo từ lệnh thực tế trên GitHub Actions. Docker Hub chỉ được push nếu cấu hình secrets `DOCKERHUB_USERNAME` và `DOCKERHUB_TOKEN`. Jenkins cần instance/credential người dùng tự cấu hình; nếu không có, ảnh và log báo rõ trạng thái chưa thực hiện, không thay bằng ảnh giả.

## Bảng so sánh

Xem [CI_VS_CD.md](CI_VS_CD.md).
