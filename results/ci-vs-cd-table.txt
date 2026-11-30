# So sánh CI và CD — Lab 8

| Tiêu chí | CI (Lab 7) | CD (Lab 8) |
|---|---|---|
| Mục đích | Tích hợp và kiểm tra thay đổi mã nguồn sớm | Đóng gói, phát hành và triển khai phiên bản đã đạt CI |
| Đầu vào | Commit / pull request | Artifact hoặc image đã build và được chấp nhận |
| Công việc chính | Build, test, phân tích chất lượng | Build image, scan, push registry, deploy, verify |
| Output | Kết quả kiểm thử, artifact (ví dụ JAR) | Image trong registry và container đang chạy |
| Công cụ trong lab | Maven, SonarQube, Nexus | Docker, Docker Hub, Jenkins, Compose |
| Câu hỏi | “Thay đổi này có đủ an toàn để tích hợp?” | “Phiên bản này có thể phát hành và chạy được?” |
| Thất bại có nghĩa | Phát hiện lỗi trong code hoặc kiểm thử | Image không được phát hành hoặc ứng dụng không deploy/verify được |
| Tần suất | Thường ở mỗi commit / pull request | Sau khi CI đạt hoặc theo lịch phát hành |

Luồng hoàn chỉnh: **CI pass → build image → scan → push registry → deploy → verify**. CI và CD nối tiếp nhau nhưng giải quyết hai mục tiêu khác nhau.
