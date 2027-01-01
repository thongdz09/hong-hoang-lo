# Hồng Hoang Lộ Android

Bản Android đóng gói trực tiếp game Vite vào ứng dụng Capacitor; màn hình game không phụ thuộc vào việc mở GitHub Pages. Bundle đi kèm APK nên game có thể mở offline sau khi cài.

## Cấu hình ứng dụng

- Tên hiển thị: `Hồng Hoang Lộ`
- Application ID: `com.thongdz09.honghoanglo` (giữ cố định sau khi phát hành)
- Capacitor: 9.1.1
- Android tối thiểu: Android 8.0 / API 26
- Compile/target: Android 17 / API 37

## Build APK thử nghiệm trên máy tính

Cần Node.js 24+, Android Studio 2026.1.4+, Android SDK 37 và JDK 21.

Lần đầu, trong thư mục repository:

```bash
npm install
npm run build
npm run android:add
npm run android:sync
cd android
./gradlew assembleDebug
```

APK debug được tạo tại:

`android/app/build/outputs/apk/debug/app-debug.apk`

Sau những lần cập nhật game, chạy:

```bash
npm run android:sync
cd android
./gradlew assembleDebug
```

## Tải APK từ GitHub Actions

1. Mở repository → tab **Actions**.
2. Chọn workflow **Android package**.
3. Mở lần chạy có dấu xanh thành công.
4. Tải artifact **hong-hoang-lo-debug-apk** và giải nén để lấy `app-debug.apk`.

Workflow cũng tạo artifact **hong-hoang-lo-release-aab-unsigned** để kiểm tra bundle. AAB này chưa có chữ ký phát hành nên không thể tải thẳng lên Google Play.

## AAB phát hành Google Play

Google Play yêu cầu AAB được ký bằng upload key. Không đặt keystore hoặc mật khẩu trong source code và không commit chúng lên repository. Chủ tài khoản phát hành/người giám hộ nên tạo upload key, cất bản sao an toàn, sau đó ký AAB bằng Android Studio → **Build → Generate Signed Bundle / APK** và bật Play App Signing trong Play Console.

APK debug chỉ dành cho cài thử. Không dùng khóa debug làm khóa phát hành.

## Dữ liệu lưu

Bản Android có vùng lưu cục bộ riêng của ứng dụng. Dữ liệu `localStorage` từ Chrome/GitHub Pages không tự động chuyển vào Android app. Hãy giữ bản web và sao lưu dữ liệu cũ trước khi chuyển hẳn sang app.

## Cập nhật tài nguyên

Lệnh `npm run build` copy thư mục `assets/`, `manifest.webmanifest` và `sw.js` vào `dist/` để Vite/Capacitor không bỏ sót ảnh, icon và tệp offline. App native không đăng ký Service Worker của bản web; tài nguyên offline được đọc trực tiếp từ bundle trong APK.
