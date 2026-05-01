<template>
  <div class="d-flex flex-column align-items-center justify-content-center min-vh-100" style="background: #f4f6fb;">
    <!-- Top Card -->
    <div class="row mt-3">
      <div class="col-lg-12">
        <div class="d-flex justify-content-center">
          <div class="card rounded-4 p-4 shadow-sm" style="width: 1100px; border: 1px solid #e0e7ef;">

            <!-- Banner -->
            <div class="d-flex justify-content-center mb-3">
              <div class="rounded-4 px-4 py-3 text-center w-100"
                style="background: linear-gradient(135deg, #378ADD 0%, #185FA5 100%);">
                <h5 class="text-white mb-0" style="font-weight: 500; letter-spacing: 0.01em;">
                  Chọn dự án để AI phân tích và đề xuất
                </h5>
              </div>
            </div>

            <!-- Selects -->
            <div class="row g-3 px-2">
              <div class="col-lg-12">
                <div class="card" style="width: 100%; height: 250px;">
                  <div class="card-header bg-light">
                    <i class="fa-solid fa-list"></i> Danh sách dự án
                  </div>
                  <div class="card-body p-0 mt-2" style="overflow-y: auto;">
                    <ul class="list-group list-group-flush">
                      <li class="list-group-item d-flex align-items-center">
                        <input class="form-check-input mb-2 me-3" type="checkbox">
                        Dự án: <span class="text-primary ms-2"><b class="text-success">Xây dựng</b> </span>
                      </li>
                      <li class="list-group-item d-flex align-items-center">
                        <input class="form-check-input mb-2 me-3" type="checkbox">
                        Dự án: <span class="text-primary ms-2"><b class="text-success">Sân golf</b> </span>
                      </li>
                      <li class="list-group-item d-flex align-items-center">
                        <input class="form-check-input mb-2 me-3" type="checkbox">
                        Dự án: <span class="text-primary ms-2"><b class="text-success">Design shirt</b> </span>
                      </li>
                      <li class="list-group-item d-flex align-items-center">
                        <input class="form-check-input mb-2 me-3" type="checkbox">
                        Dự án: <span class="text-primary ms-2"><b class="text-success">Design Website</b> </span>
                      </li>
                      <li class="list-group-item d-flex align-items-center">
                        <input class="form-check-input mb-2 me-3" type="checkbox">
                        Dự án: <span class="text-primary ms-2"><b class="text-success">Documentation</b> </span>
                      </li>
                      <li class="list-group-item d-flex align-items-center">
                        <input class="form-check-input mb-2 me-3" type="checkbox">
                        Dự án: <span class="text-primary ms-2"><b class="text-success">Bug Fixing</b> </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <!-- Analyze Button -->
            <div class="px-2">
              <button type="button"
                class="btn btn-primary w-100 rounded-3 d-flex align-items-center justify-content-center gap-2"
                style="height: 54px; font-size: 15px; font-weight: 500; background: #185FA5; border: none;">
                <i class="fa-solid fa-magnifying-glass"></i>
                Phân tích và tìm người phù hợp
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- Table Card -->
    <div class="row mt-3 mb-4">
      <div class="d-flex justify-content-center">
        <div class="card shadow-sm rounded-4" style="width: 1100px; border: 1px solid #e0e7ef; overflow: hidden;">

          <!-- Table Header -->
          <div class="d-flex align-items-center justify-content-between px-4 py-3"
            style="border-bottom: 1px solid #e0e7ef; background: #fff;">
            <span style="font-size: 14px; font-weight: 600; color: #1a2f4a;">
              AI đề xuất thành viên phù hợp nhất cho nhiệm vụ
            </span>
            <span class="badge rounded-pill"
              style="background: #e6f1fb; color: #0c447c; font-size: 12px; font-weight: 500; padding: 4px 12px;">
              8 kết quả
            </span>
          </div>

          <!-- Table -->
          <div class="table-responsive" style="max-height: 400px; overflow-y: auto;">
            <table class="table table-hover mb-0" style="font-size: 13.5px;">
              <thead style="position: sticky; top: 0; z-index: 1;">
                <tr style="background: #e6f1fb;">
                  <th class="px-4 py-3"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Mã AI</th>
                  <th class="px-4 py-3"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Tên nhiệm vụ</th>
                  <th class="px-4 py-3"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Tên thành viên</th>
                  <th class="px-4 py-3"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Điểm phù hợp</th>
                  <th class="px-4 py-3"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Trạng thái</th>
                  <th class="px-4 py-3"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Ngày phân công đã duyệt</th>
                  <th class="px-4 py-3 text-center"
                    style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                    Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="member in members" :key="member.id" style="border-bottom: 1px solid #f0f4f9;">
                  <td class="px-4 py-3 align-middle">
                    <span style="font-family: monospace; font-size: 12px; font-weight: 600; color: #185FA5;">{{
                      member.ido }}</span>
                  </td>
                  <td class="px-4 py-3 align-middle">
                    <span style="font-family: monospace; font-size: 12px; font-weight: 600; color: #185FA5;">{{
                      member.id }}</span>
                  </td>
                  <td class="px-4 py-3 align-middle" style="font-weight: 500; color: #1a2f4a;">{{ member.name }}</td>
                  <td class="px-4 py-3 align-middle">
                    <span class="badge rounded-pill"
                      style="background: #eaf3de; color: #27500a; font-weight: 500; font-size: 11.5px; padding: 4px 10px;">
                      {{ member.skill }}
                    </span>
                  </td>
                  <td class="px-4 py-3 align-middle">
                    <span class="badge rounded-pill"
                      :style="member.level === 'Cao'
                        ? 'background: #faece7; color: #712b13; font-weight: 500; font-size: 11.5px; padding: 4px 10px;'
                        : 'background: #faeeda; color: #633806; font-weight: 500; font-size: 11.5px; padding: 4px 10px;'">
                      {{ member.level }}
                    </span>
                  </td>
                  <td class="px-4 py-3 align-middle">
                    <span style="font-family: monospace; font-size: 12px; font-weight: 600; color: #185FA5;">{{
                      member.free }}</span>
                  </td>
                  <td class="px-4 py-3 align-middle text-center">
                    <button type="button" class="btn btn-outline-primary btn-sm me-2"
                      style="width: 34px; height: 34px; padding: 0; border-radius: 8px;" data-bs-toggle="modal"
                      data-bs-target="#update">
                      <i class="ms-1 fa-regular fa-calendar-check"></i>
                    </button>
                    <button type="button" class="btn btn-outline-danger btn-sm"
                      style="width: 34px; height: 34px; padding: 0; border-radius: 8px;" data-bs-toggle="modal" data-bs-target="#delete">
                      <i class=" ms-1 fa-regular fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
    <!-- Modal delete-->
    <div class="modal fade" id="delete" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title text-white" id="themmoiLabel">
              <i class="fa-regular fa-trash-can"></i> Xóa thành viên
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center">
            <i class="fa-solid fa-triangle-exclamation fa-4x text-danger"></i>
            <div class="mt-2"><b>Bạn có chắc muốn xóa đề xuất này không !</b></div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-danger">
              <i class="fa-solid fa-xmark me-1"></i>Delete
            </button>
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'PhanCongNhiemVu',
  data() {
    return {
      members: [
        { ido: 'AI001', id: 'Testing', name: 'Nguyễn Văn An', skill: '0.1', level: 'Duyệt', free: '02/03/2024' },
        { ido: 'AI002', id: 'Frontend', name: 'Trần Thị Bình', skill: '0.2', level: 'Chưa duyệt', free: '03/03/2024' },
        { ido: 'AI003', id: 'Backend', name: 'Lê Minh Cường', skill: '0.3', level: 'Duyệt', free: '04/03/2024' },
        { ido: 'AI004', id: 'Backend', name: 'Phạm Thu Hà', skill: '0.4', level: 'Duyệt', free: '05/03/2024' },
        { ido: 'AI005', id: 'Backend', name: 'Hoàng Đức Minh', skill: '0.5', level: 'Chưa duyệt', free: '06/03/2024' },
        { ido: 'AI006', id: 'Frontend', name: 'Vũ Thị Lan', skill: '0.6', level: 'Duyệt', free: '07/03/2024' },
        { ido: 'AI007', id: 'ProjectManagement', name: 'Đặng Quang Huy', skill: '0.7', level: 'Chưa duyệt', free: '08/03/2024' },
        { ido: 'AI008', id: 'DataAnalysis', name: 'Bùi Thị Mai', skill: '0.8', level: 'Duyệt', free: '09/03/2024' },
      ]
    };
  }
}
</script>

<style scoped>
.table-hover tbody tr:hover {
  background-color: #f0f6ff !important;
}

.btn-outline-primary:hover {
  background-color: #185FA5 !important;
  border-color: #185FA5 !important;
  color: #fff !important;
}

.btn-outline-danger:hover {
  background-color: #a32d2d !important;
  border-color: #a32d2d !important;
  color: #fff !important;
}

select:focus {
  border-color: #378ADD !important;
  box-shadow: 0 0 0 3px rgba(55, 138, 221, 0.15) !important;
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f0f4f9;
}

::-webkit-scrollbar-thumb {
  background: #b5d4f4;
  border-radius: 4px;
}
</style>