import './styles/main.css';

// Mock Data (Local Storage in real implementation)
const vehicles = [
  { id: 'v1', name: '현대 그랜드 스타렉스', type: '승합차', status: 'AVAILABLE', icon: 'fa-van-shuttle' },
  { id: 'v2', name: '기아 카니발', type: '승합차', status: 'IN_USE', icon: 'fa-car-side' },
  { id: 'v3', name: '현대 포터 II', type: '트럭', status: 'AVAILABLE', icon: 'fa-truck' },
  { id: 'v4', name: '기아 봉고 III', type: '트럭', status: 'MAINTENANCE', icon: 'fa-truck-pickup' },
];

const dispatches = [
  { id: 'd1', vehicleId: 'v2', applicant: '홍길동', purpose: '현장 답사', startTime: '2026-05-12T13:00', endTime: '2026-05-12T17:00', status: 'ACTIVE' },
  { id: 'd2', vehicleId: 'v1', applicant: '김철수', purpose: '자재 운반', startTime: '2026-05-13T09:00', endTime: '2026-05-13T12:00', status: 'SCHEDULED' }
];

// Main Template
const appTemplate = `
  <header class="glass">
    <div class="brand">
      <i class="fa-solid fa-truck-fast"></i>
      DispatchPro
    </div>
    <div class="user-profile">
      <span>관리자님</span>
      <div class="avatar">
        <i class="fa-solid fa-user"></i>
      </div>
    </div>
  </header>

  <main>
    <div class="dashboard-header">
      <h1>차량 현황 및 배차 관리</h1>
      <button class="btn btn-primary" id="btn-new-dispatch">
        <i class="fa-solid fa-plus"></i> 신규 배차 신청
      </button>
    </div>

    <section class="vehicle-grid" id="vehicle-grid"></section>

    <section class="dispatch-section glass" style="padding: 2rem; border-radius: var(--radius-lg); margin-top: 2rem;">
      <h2>예약된 배차 일정</h2>
      <div class="dispatch-list" id="dispatch-list"></div>
    </section>
  </main>

  <!-- Modal for New Dispatch -->
  <div class="modal-overlay" id="dispatch-modal">
    <div class="modal-content glass">
      <div class="modal-header">
        <h2>신규 배차 신청</h2>
        <button class="btn-icon" id="btn-close-modal"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form id="dispatch-form">
        <div class="form-group">
          <label for="vehicleSelect">차량 선택</label>
          <select id="vehicleSelect" class="form-control" required>
            <option value="">차량을 선택하세요</option>
            ${vehicles.filter(v => v.status !== 'MAINTENANCE').map(v => `<option value="${v.id}">${v.name} (${v.type})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="applicantName">신청자</label>
          <input type="text" id="applicantName" class="form-control" required placeholder="이름 입력">
        </div>
        <div class="form-group">
          <label for="dispatchPurpose">목적</label>
          <input type="text" id="dispatchPurpose" class="form-control" required placeholder="사용 목적 입력">
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
          <div class="form-group">
            <label for="startTime">시작 시간</label>
            <input type="datetime-local" id="startTime" class="form-control" required>
          </div>
          <div class="form-group">
            <label for="endTime">종료 시간</label>
            <input type="datetime-local" id="endTime" class="form-control" required>
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn" id="btn-cancel-modal">취소</button>
          <button type="submit" class="btn btn-primary">신청하기</button>
        </div>
      </form>
    </div>
  </div>
`;

function getStatusBadge(status) {
  const map = {
    'AVAILABLE': '<span class="badge badge-available">이용 가능</span>',
    'IN_USE': '<span class="badge badge-in-use">운행 중</span>',
    'MAINTENANCE': '<span class="badge badge-maintenance">점검 중</span>',
    'SCHEDULED': '<span class="badge badge-available">예약됨</span>',
    'ACTIVE': '<span class="badge badge-in-use">운행 중</span>',
  };
  return map[status] || '';
}

function renderVehicles() {
  const container = document.getElementById('vehicle-grid');
  container.innerHTML = vehicles.map(v => `
    <div class="vehicle-card glass">
      <div class="vehicle-card-header">
        <div class="vehicle-icon"><i class="fa-solid ${v.icon}"></i></div>
        ${getStatusBadge(v.status)}
      </div>
      <div class="vehicle-info">
        <h3>${v.name}</h3>
        <p>${v.type}</p>
      </div>
    </div>
  `).join('');
}

function renderDispatches() {
  const container = document.getElementById('dispatch-list');
  
  if (dispatches.length === 0) {
    container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">예약된 배차 일정이 없습니다.</p>';
    return;
  }

  container.innerHTML = dispatches.map(d => {
    const v = vehicles.find(vec => vec.id === d.vehicleId);
    const start = new Date(d.startTime).toLocaleString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' });
    const end = new Date(d.endTime).toLocaleString('ko-KR', { hour: '2-digit', minute:'2-digit' });
    
    return `
      <div class="dispatch-item glass">
        <div class="dispatch-time">
          <div>${start}</div>
          <div style="color: var(--text-muted); font-size: 0.8em;">~ ${end}</div>
        </div>
        <div class="dispatch-details">
          <h4>${v ? v.name : '알 수 없는 차량'}</h4>
          <p>${d.purpose} • ${d.applicant}</p>
        </div>
        ${getStatusBadge(d.status)}
        <button class="btn-icon" onclick="alert('상세 보기 기능은 v1.1에서 제공됩니다.')"><i class="fa-solid fa-ellipsis-vertical"></i></button>
      </div>
    `;
  }).join('');
}

function setupEventListeners() {
  const modal = document.getElementById('dispatch-modal');
  const btnNew = document.getElementById('btn-new-dispatch');
  const btnClose = document.getElementById('btn-close-modal');
  const btnCancel = document.getElementById('btn-cancel-modal');
  const form = document.getElementById('dispatch-form');

  const openModal = () => modal.classList.add('active');
  const closeModal = () => {
    modal.classList.remove('active');
    form.reset();
  };

  btnNew.addEventListener('click', openModal);
  btnClose.addEventListener('click', closeModal);
  btnCancel.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newDispatch = {
      id: 'd' + Date.now(),
      vehicleId: document.getElementById('vehicleSelect').value,
      applicant: document.getElementById('applicantName').value,
      purpose: document.getElementById('dispatchPurpose').value,
      startTime: document.getElementById('startTime').value,
      endTime: document.getElementById('endTime').value,
      status: 'SCHEDULED'
    };

    dispatches.push(newDispatch);
    
    // Update vehicle status if it starts now (simplified logic)
    const now = new Date();
    const start = new Date(newDispatch.startTime);
    if(start <= now) {
      newDispatch.status = 'ACTIVE';
      const v = vehicles.find(vec => vec.id === newDispatch.vehicleId);
      if(v) v.status = 'IN_USE';
    }

    renderVehicles();
    renderDispatches();
    closeModal();
    
    // Optional: Add a toast notification here
  });
}

// Initialize App
document.querySelector('#app').innerHTML = appTemplate;
renderVehicles();
renderDispatches();
setupEventListeners();
