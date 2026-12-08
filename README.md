
cat > README.md <<'EOF'
# CampusGear

> Ứng dụng quản lý phiếu mượn thiết bị sinh viên
>
> Môn học: Tính toán di động (Mobile Computing)
>
> Bài thực hành: MC-Lab03

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo)
![React Native](https://img.shields.io/badge/React_Native-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Version](https://img.shields.io/badge/Version-1.0.0-00897B?style=for-the-badge)

---

## 1. Giới thiệu

CampusGear là ứng dụng hỗ trợ sinh viên tra cứu,
lựa chọn và đăng ký mượn thiết bị phục vụ học tập,
đồ án và các sự kiện.

Ứng dụng được xây dựng trong khuôn khổ bài thực hành
MC-Lab03 của môn Tính toán di động, nhằm vận dụng
kiến thức về React Native, TypeScript, Expo Router,
UI Components, React Hooks và Context API.

CampusGear sử dụng dữ liệu mẫu và các service
bất đồng bộ giả lập, không yêu cầu kết nối
máy chủ hoặc cơ sở dữ liệu bên ngoài.

## 2. Mục tiêu

- Xây dựng ứng dụng di động bằng React Native.
- Sử dụng TypeScript để đảm bảo an toàn kiểu dữ liệu.
- Xây dựng các UI Component có khả năng tái sử dụng.
- Quản lý trạng thái bằng React Hooks và Context API.
- Xử lý các tác vụ bất đồng bộ.
- Tách biệt giao diện và logic nghiệp vụ.
- Kiểm tra dữ liệu theo các quy tắc nghiệp vụ.
- Tổ chức mã nguồn dễ bảo trì và mở rộng.

## 3. Chức năng chính

### 3.1. Danh sách thiết bị

- Hiển thị tám thiết bị dưới dạng lưới hai cột.
- Tìm kiếm tiếng Việt có dấu và không dấu.
- Lọc thiết bị theo nhóm.
- Lọc thiết bị còn máy.
- Kết hợp đồng thời các điều kiện tìm kiếm và lọc.
- Hiển thị trạng thái Loading, Error và Empty State.
- Hỗ trợ tải lại dữ liệu khi xảy ra lỗi.
- Hiển thị số lượng thiết bị đã chọn.
- Hiển thị tổng số lượng và tổng tiền cọc.

### 3.2. Chi tiết thiết bị

- Hiển thị hình ảnh và tên thiết bị.
- Hiển thị thông tin mô tả.
- Hiển thị tiền cọc và số lượng tồn kho.
- Hiển thị danh sách phụ kiện nếu có.
- Hỗ trợ thêm thiết bị vào phiếu mượn.
- Hiển thị lý do khi không thể thêm thiết bị.

### 3.3. Phiếu mượn

- Tăng và giảm số lượng thiết bị.
- Xóa thiết bị khi số lượng giảm về 0.
- Điều chỉnh thời gian mượn từ 1 đến 7 ngày.
- Lựa chọn mục đích mượn:
  - Môn học.
  - Đồ án.
  - Sự kiện.
- Kiểm tra nội dung mô tả sự kiện.
- Tự động tính tiền cọc, phí dịch vụ và tổng cộng.
- Gửi phiếu mượn thông qua service bất đồng bộ.
- Khóa các thao tác trong quá trình gửi phiếu.
- Ngăn gửi yêu cầu trùng lặp.
- Xử lý lỗi gửi phiếu.

### 3.4. Kết quả và theo dõi trạng thái

- Hiển thị mã phiếu mượn.
- Hiển thị thông tin thiết bị và chi phí.
- Tự động cập nhật trạng thái xử lý phiếu.
- Quản lý vòng đời Timer bằng Effect Cleanup.
- Bảo vệ màn hình kết quả bằng Route Guard.
- Xóa phiếu đang lập sau khi gửi thành công.

## 4. Luồng hoạt động của ứng dụng

```mermaid
flowchart TD
    A[Khởi động ứng dụng] --> B[Tải dữ liệu thiết bị]
    B -->|Thành công| C[Danh sách thiết bị]
    B -->|Thất bại| D[Thông báo lỗi]
    D -->|Thử lại| B
    C --> E[Chi tiết thiết bị]
    C --> F[Phiếu mượn]
    E --> F
    F --> G{Phiếu hợp lệ?}
    G -->|Không| F
    G -->|Có| H[Gửi phiếu]
    H -->|Thất bại| F
    H -->|Thành công| I[Màn hình kết quả]
    I --> J[Chờ duyệt]
    J --> K[Đã duyệt]
    K --> L[Sẵn sàng nhận máy]
    L --> C
```

## 5. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| React Native | Xây dựng giao diện đa nền tảng |
| Expo | Môi trường phát triển ứng dụng |
| Expo Router | Quản lý điều hướng |
| TypeScript | Kiểm tra kiểu dữ liệu |
| Context API | Quản lý trạng thái dùng chung |
| React Hooks | Quản lý state và vòng đời |
| StyleSheet | Định nghĩa giao diện |
| Promise | Xử lý tác vụ bất đồng bộ |
| FlatList | Hiển thị danh sách thiết bị |

## 6. Kiến trúc mã nguồn

Ứng dụng được tổ chức theo Feature-based Architecture,
phân tách các chức năng thành những module riêng biệt.

```text
CampusGear/
├── assets/
│   └── images/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── equipment.tsx
│   │   ├── slip.tsx
│   │   └── result.tsx
│   ├── components/
│   │   ├── AppButton.tsx
│   │   ├── ChipGroup.tsx
│   │   ├── EmptyState.tsx
│   │   ├── QuantityStepper.tsx
│   │   └── SearchBar.tsx
│   ├── constants/
│   ├── features/
│   │   ├── catalog/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── CatalogScreen.tsx
│   │   │   └── EquipmentScreen.tsx
│   │   └── borrow/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── services/
│   │       ├── utils/
│   │       ├── BorrowContext.tsx
│   │       ├── SlipScreen.tsx
│   │       └── ResultScreen.tsx
│   ├── types/
│   └── utils/
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### Trách nhiệm của các thành phần

| Thành phần | Trách nhiệm |
|---|---|
| app | Khai báo route và cấu hình điều hướng |
| components | Các UI Component dùng chung |
| constants | Hằng số và cấu hình giao diện |
| features/catalog | Quản lý danh sách và chi tiết thiết bị |
| features/borrow | Quản lý nghiệp vụ phiếu mượn |
| types | Định nghĩa kiểu dữ liệu |
| utils | Các hàm tiện ích và xử lý nghiệp vụ |
| hooks | Đóng gói logic React Hooks |
| services | Xử lý các tác vụ bất đồng bộ |

## 7. Các màn hình và điều hướng

| Route | Màn hình |
|---|---|
| `/` | Danh sách thiết bị |
| `/equipment` | Chi tiết thiết bị |
| `/slip` | Phiếu mượn |
| `/result` | Kết quả gửi phiếu |

## 8. Dữ liệu mẫu

| Thiết bị | Nhóm | Tiền cọc (đ) | Tồn kho |
|---|---|---:|---:|
| Arduino Uno R3 | Mạch điện tử | 150.000 | 8 |
| Raspberry Pi 5 | Mạch điện tử | 800.000 | 3 |
| Điện thoại Android | Di động, VR | 1.500.000 | 4 |
| Máy tính bảng | Di động, VR | 2.000.000 | 0 |
| Kính VR | Di động, VR | 2.500.000 | 1 |
| Máy ảnh | Ảnh, âm thanh | 2.500.000 | 2 |
| Micro thu âm | Ảnh, âm thanh | 400.000 | 5 |
| Máy chiếu mini | Ảnh, âm thanh | 1.000.000 | 2 |

## 9. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| BR-01 | Không cho phép mượn thiết bị hết máy. |
| BR-02 | Mỗi loại tối đa 2 chiếc và không vượt tồn kho. |
| BR-03 | Tổng số lượng trong một phiếu tối đa 4 chiếc. |
| BR-04 | Xóa thiết bị khi số lượng giảm về 0. |
| BR-05 | Thời gian mượn từ 1 đến 7 ngày. |
| BR-06 | Phí dịch vụ 5.000đ/chiếc/ngày; miễn phí Môn học. |
| BR-07 | Mô tả sự kiện có tối thiểu 10 ký tự sau khi trim. |
| BR-08 | Tổng cộng bằng tiền cọc cộng phí dịch vụ. |
| BR-09 | Phiếu chuyển tuần tự qua ba trạng thái xử lý. |

## 10. Công thức tính chi phí

```text
Tiền cọc = Tổng (Số lượng × Tiền cọc mỗi thiết bị)

Phí dịch vụ:
    Môn học = 0
    Đồ án hoặc Sự kiện = Số chiếc × Số ngày × 5.000

Tổng cộng = Tiền cọc + Phí dịch vụ
```

### Ví dụ

Mượn hai Arduino Uno R3 trong ba ngày
với mục đích Đồ án:

| Khoản phí | Số tiền |
|---|---:|
| Tiền cọc | 300.000đ |
| Phí dịch vụ | 30.000đ |
| Tổng cộng | 330.000đ |

## 11. Quản lý trạng thái

CampusGear sử dụng Context API để chia sẻ
trạng thái phiếu mượn giữa các màn hình.

Các kỹ thuật được áp dụng:

- Immutability.
- Functional Update.
- Derived Data.
- One-way Data Flow.
- Type Narrowing.
- Generic Components.
- Effect Cleanup.
- Route Guard.
- Separation of Concerns.

## 12. Custom Hooks

| Custom Hook | Chức năng |
|---|---|
| useEquipment | Tải dữ liệu, Loading, Error và Retry |
| useSubmitBorrow | Gửi phiếu và ngăn gửi trùng lặp |
| useBorrowStatus | Theo dõi trạng thái và quản lý Timer |
| useBorrow | Truy cập trạng thái từ BorrowContext |

## 13. Xử lý bất đồng bộ

Ứng dụng sử dụng Promise và thời gian trễ giả lập
để mô phỏng quá trình trao đổi dữ liệu với máy chủ.

| Tác vụ | Độ trễ mặc định |
|---|---:|
| Tải danh sách thiết bị | 1.200 ms |
| Gửi phiếu mượn | 1.500 ms |
| Chuyển trạng thái phiếu | 5.000 ms mỗi bước |

### Tiến trình xử lý phiếu

```mermaid
flowchart LR
    A[Chờ duyệt] -->|5 giây| B[Đã duyệt]
    B -->|5 giây| C[Sẵn sàng nhận máy]
```

Timer được hủy khi đạt trạng thái cuối cùng
hoặc khi component bị unmount.

## 14. Hướng dẫn cài đặt và chạy ứng dụng

### Yêu cầu môi trường

- Node.js tương thích với phiên bản Expo của dự án.
- npm.
- Git.
- Trình duyệt Web.

### Bước 1. Clone repository

```bash
git clone https://github.com/Yuzuru2811/CampusGear.git
cd CampusGear
```

### Bước 2. Cài đặt thư viện

```bash
npm ci
```

### Bước 3. Kiểm tra TypeScript

```bash
npx tsc --noEmit
```

### Bước 4. Chạy ứng dụng trên Web

```bash
npm run web
```

Truy cập địa chỉ được hiển thị trong Terminal,
thông thường là:

http://localhost:8081

### Bước 5. Khởi động Expo

```bash
npx expo start
```

Có thể sử dụng môi trường phát triển tương thích
để chạy ứng dụng trên Android hoặc iOS.

## 15. Kiểm thử và đánh giá

Các luồng giao diện chính của CampusGear đã được
kiểm thử trên môi trường Expo Web.

Nội dung kiểm thử bao gồm:

- Tải danh sách thiết bị.
- Tìm kiếm tiếng Việt không dấu.
- Lọc thiết bị.
- Giới hạn số lượng mượn.
- Kiểm tra tồn kho.
- Tính toán chi phí.
- Kiểm tra mô tả sự kiện.
- Gửi phiếu mượn.
- Theo dõi trạng thái xử lý.
- Kiểm tra kiểu dữ liệu TypeScript.

### Kết quả kiểm tra TypeScript

```bash
npx tsc --noEmit
```

Kết quả ghi nhận:

```text
Exit code: 0
```

Các trường hợp kiểm thử chi tiết, hình ảnh minh chứng
và phạm vi chưa được xác nhận đầy đủ được trình bày
trong báo cáo MC-Lab03.

## 16. Giả lập lỗi

### Lỗi tải dữ liệu

Tệp liên quan:

```text
src/features/catalog/hooks/useEquipment.ts
```

Bật cấu hình:

```typescript
const SIMULATE_ERROR = true;
```

### Lỗi gửi phiếu

Tệp liên quan:

```text
src/features/borrow/services/borrowService.ts
```

Bật cấu hình:

```typescript
const SIMULATE_ERROR = true;
```

Sau khi kiểm thử, khôi phục các cấu hình
giả lập lỗi về `false`.

## 17. Hạn chế hiện tại

- Sử dụng dữ liệu mẫu thay cho cơ sở dữ liệu thực tế.
- Chưa tích hợp Backend API.
- Chưa có chức năng đăng nhập và xác thực sinh viên.
- Chưa lưu trữ lịch sử phiếu mượn lâu dài.
- Trạng thái duyệt phiếu được mô phỏng bằng Timer.
- Chưa kiểm thử đầy đủ trên thiết bị Android và iOS.

## 18. Hướng phát triển

- Tích hợp REST API và cơ sở dữ liệu.
- Xây dựng chức năng xác thực sinh viên.
- Lưu trữ lịch sử mượn thiết bị.
- Đồng bộ tồn kho theo thời gian thực.
- Gửi thông báo khi phiếu được duyệt.
- Bổ sung Unit Test và Integration Test.
- Cải thiện khả năng tương thích đa nền tảng.

## 19. Thông tin bài thực hành

| Nội dung | Thông tin |
|---|---|
| Tên ứng dụng | CampusGear |
| Môn học | Tính toán di động |
| Bài thực hành | MC-Lab03 |
| Phiên bản | 1.0.0 |
| Ngôn ngữ lập trình | TypeScript |
| Framework | React Native |
| Nền tảng phát triển | Expo |

## 20. Tài liệu tham khảo

- MCLab03 - UI Components (Requirement).
- MCLab03 - UI Components (Instruction).
- [React Documentation](https://react.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

**CampusGear — Khám phá. Mượn thiết bị. Sáng tạo.**

Dự án được phát triển phục vụ mục đích học tập
và thực hành môn Tính toán di động.
EOF
