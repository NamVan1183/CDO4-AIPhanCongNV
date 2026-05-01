<template>
    <div>
        <!-- Table Card -->
        <div class="row mt-3 mb-4">
            <div class="d-flex justify-content-center">
                <div class="card shadow-sm rounded-4"
                    style="width: 1100px; border: 1px solid #e0e7ef; overflow: hidden;">

                    <!-- Table Header -->
                    <div class="d-flex align-items-center justify-content-between px-4 py-3"
                        style="border-bottom: 1px solid #e0e7ef; background: #fff;">
                        <span style="font-size: 14px; font-weight: 600; color: #1a2f4a;">
                            Phân công nhiệm vụ chính thức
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
                                        Mã phân công</th>
                                    <th class="px-4 py-3"
                                        style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                                        Người duyệt</th>
                                    <th class="px-4 py-3"
                                        style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                                        Nhân viên nhận</th>
                                    <th class="px-4 py-3"
                                        style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                                        Nhiệm vụ</th>
                                    <th class="px-4 py-3"
                                        style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                                        Ngày duyệt</th>
                                    <th class="px-4 py-3"
                                        style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                                        Trạng thái</th>
                                    <th class="px-4 py-3"
                                        style="color: #0c447c; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #b5d4f4; white-space: nowrap;">
                                        Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="member in members" :key="member.id"
                                    style="border-bottom: 1px solid #f0f4f9;">
                                    <td class="px-4 py-3 align-middle">
                                        <span
                                            style="font-family: monospace; font-size: 12px; font-weight: 600; color: #185FA5;">{{
                                                member.ido }}</span>
                                    </td>
                                    <td class="px-4 py-3 align-middle">
                                        <span
                                            style="font-family: monospace; font-size: 12px; font-weight: 600; color: #185FA5;">{{
                                                member.id }}</span>
                                    </td>
                                    <td class="px-4 py-3 align-middle" style="font-weight: 500; color: #1a2f4a;">{{
                                        member.name }}</td>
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
                                        <span
                                            style="font-family: monospace; font-size: 12px; font-weight: 600; color: #185FA5;">{{
                                                member.free }}</span>
                                    </td>
                                    <td class="px-4 py-3 align-middle text-center">
                                        <button type="button" class="btn btn-outline-primary btn-sm me-2"
                                            style="width: 34px; height: 34px; padding: 0; border-radius: 8px;"
                                            data-bs-toggle="modal" data-bs-target="#update">
                                            <i class="ms-1 fa-regular fa-pen-to-square"></i>
                                        </button>
                                        <button type="button" class="btn btn-outline-danger btn-sm"
                                            style="width: 34px; height: 34px; padding: 0; border-radius: 8px;"
                                            data-bs-toggle="modal" data-bs-target="#delete">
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
        <!-- Modal update-->
        <div class="modal fade" id="update" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title text-white" id="themmoiLabel">
                            <i class="fa-solid fa-file-pen"></i> Chỉnh sửa nhiệm vụ chính thức
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row gx-3">
                            <div class="col-lg-6">

                                <label class="mt-2"><b>Người duyệt</b></label>
                                <input type="text" class="form-control" placeholder="">

                                <!-- <label class="mt-2"><b>Trạng thái</b></label>
                                <select class="form-select">
                                    <option selected>Chọn trạng thái</option>
                                    <option value="hoan-thanh">Hoàn thành</option>
                                    <option value="dang-lam">Đang làm</option>
                                    <option value="cho-duyet">Tạm ngưng</option>
                                </select> -->
                                <label class="mt-2"><b>Nhân viên nhận</b></label>
                                <input type="text" class="form-control" placeholder="">
                                <label class="mt-2"><b>Nhiệm vụ</b></label>
                                <input type="text" class="form-control" placeholder="">
                                

                            </div>
                            <div class="col-lg-6">
                                <div class="row g-2 mb-3 mt-2">
                                    <div class="col">
                                        <label><b>Ngày duyệt</b></label>
                                        <input type="date" class="form-control">
                                    </div>

                                </div>
                                <label class="mt-2"><b>Trạng thái</b></label>
                                <select class="form-select">
                                    <option selected>Chọn trạng thái</option>
                                    <option value="hoan-thanh">Đã nhận</option>
                                    <option value="dang-lam">Đang duyệt</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                            <i class="fa-solid fa-xmark me-1"></i>Đóng
                        </button>
                        <button type="button" class="btn btn-primary">
                            <i class="fa-solid fa-floppy-disk me-1"></i>Lưu
                        </button>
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
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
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
                { ido: 'MPC001', id: 'Ngô Văn Nam', name: 'Nguyễn Văn An', skill: 'Frontend', level: '02/03/2024', free: 'Đang duyệt' },
                { ido: 'MPC002', id: 'Nguyễn Anh Đức', name: 'Trần Thị Bình', skill: 'Backend', level: '03/03/2024', free: 'Đã nhận' },
                { ido: 'MPC003', id: 'Hoàng Đức Minh', name: 'Lê Minh Cường', skill: 'Designer', level: '04/03/2024', free: 'Đang duyệt' },
                { ido: 'MPC004', id: 'Vũ Thị Lan', name: 'Phạm Thu Hà', skill: 'Tester', level: '05/03/2024', free: 'Đang duyệt' },
                { ido: 'MPC005', id: 'Đặng Quang Huy', name: 'Hoàng Đức Minh', skill: 'Logo Design', level: '06/03/2024', free: 'Đã nhận' },
                { ido: 'MPC006', id: 'Bùi Thị Mai', name: 'Vũ Thị Lan', skill: 'A', level: '07/03/2024', free: 'Đã nhận' },
                { ido: 'MPC007', id: 'Nguyễn Văn An', name: 'Đặng Quang Huy', skill: 'B', level: '08/03/2024', free: 'Đã nhận' },
                { ido: 'MPC008', id: 'Trần Thị Bình', name: 'Bùi Thị Mai', skill: 'C', level: '09/03/2024', free: 'Đang duyệt' },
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