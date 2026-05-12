# 시스템 아키텍처 (Architecture) - 차량 배차 시스템

## 1. 기술 스택 (Technology Stack)

### 프론트엔드 (Frontend)
- **Core:** HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Build Tool:** Vite (빠른 HMR 및 최적화된 프로덕션 빌드 제공)
- **Styling:** Vanilla CSS (TailwindCSS 미사용, 정밀한 마이크로 애니메이션 및 글래스모피즘(Glassmorphism) 효과 구현)
- **Icons:** FontAwesome 또는 Heroicons (SVG 방식)

### 백엔드 / 데이터 저장소 (Backend / Data Store)
- v1.0 에서는 **로컬 스토리지(Local Storage)**를 활용하여 브라우저 내에서 데이터를 관리. 향후 서버리스 DB로 마이그레이션 가능하도록 모듈화 설계.

### 호스팅 (Hosting)
- **Cloudflare Pages:** GitHub 저장소와 연동하여 자동 빌드 및 배포

## 2. 디자인 시스템 및 아키텍처 원칙
- **Premium Design:** Google Fonts (예: 'Inter' 또는 'Outfit'), HSL 기반의 모던한 색상 팔레트 사용.
- **Dynamic Interactions:** 호버 효과, 모달 트랜지션, 탭 전환 시 부드러운 애니메이션 적용.
- **Component-based Approach:** Vanilla JS를 사용하더라도 재사용성을 위해 컴포넌트화된 렌더링 함수 작성 (`renderVehicleCard`, `renderCalendar` 등).

## 3. 디렉토리 구조 (Directory Structure)
```
/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── assets/ (Images, SVG)
└── src/
    ├── main.js (Entry point)
    ├── styles/
    │   ├── main.css
    │   ├── variables.css (Design tokens)
    │   └── components.css
    ├── components/
    │   ├── VehicleList.js
    │   ├── Calendar.js
    │   └── Modal.js
    └── utils/
        └── store.js (Local storage management)
```

## 4. 데이터 스키마 (Data Schema)

### Vehicle Object
- `id`: String (UUID)
- `name`: String (e.g., "스타렉스 01")
- `type`: String (e.g., "승합차", "트럭")
- `status`: Enum ('AVAILABLE', 'IN_USE', 'MAINTENANCE')

### Dispatch (Reservation) Object
- `id`: String (UUID)
- `vehicleId`: String
- `applicant`: String (신청자 이름)
- `purpose`: String (목적)
- `startTime`: Date/String
- `endTime`: Date/String
- `status`: Enum ('SCHEDULED', 'ACTIVE', 'COMPLETED', 'CANCELLED')
