<template>
    <div>
        <div class="row">
            <h2 class="text-center text-primary mb-3"><b><i>QUẢN LÝ ĐỘI NGŨ DỰ ÁN</i></b></h2>
            <div class="col-gl-12">
                <div class="card">
                    <div class="card-header text-center bg-primary">
                        <h5 class="text-white mb-0">BỘ LỌC THÀNH VIÊN</h5>
                    </div>
                    <div class="card-body">
                        <div class="row g-2 align-items-end mb-3">
                            

                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Tên thành viên</b></label>
                                <input type="text" class="form-control" placeholder="Nhập tên nhiệm vụ">
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Kỹ năng</b></label>
                                <input type="text" class="form-control" placeholder="Nhập kỹ năng">
                            </div>

                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Trình độ kỹ năng</b></label>
                                <select class="form-select" aria-label="Default select example">
                                    <option selected>Trình độ kỹ năng</option>
                                    <option value="1">Trung bình</option>
                                    <option value="2">Thấp</option>
                                    <option value="3">Cao</option>
                                </select>
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Điểm tải</b></label>
                                <select class="form-select" aria-label="Default select example">
                                    <option selected>Chọn trạng thái điểm tải</option>
                                    <option value="1">Bận</option>
                                    <option value="2">Rảnh</option>
                                </select>
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 col-lg-auto d-flex gap-2">
                                <button type="button" class="btn btn-secondary flex-fill flex-lg-grow-0">
                                    <i class="fa-solid fa-arrow-rotate-right me-1"></i>Làm mới
                                </button>
                                <button type="button" class="btn btn-success flex-fill flex-lg-grow-0">
                                    <i class="fa-solid fa-magnifying-glass me-1"></i>Tìm kiếm
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div class="col-lg-12 col-md-12">
                <div class="card">
                    <div class="card-header bg-primary d-flex align-items-center">
                        <div style="min-width: 170px;"></div>
                        <div class="flex-fill text-center">
                            <h5 class="text-white mb-0">DANH SÁCH THÀNH VIÊN</h5>
                        </div>
                        <div class="d-flex gap-2" style="min-width: 170px; justify-content: flex-end;">

                            <button type="button" class="btn btn-warning" data-bs-toggle="modal"
                                data-bs-target="#themmoi"><i class="fa-solid fa-folder-plus"></i>Thêm thành
                                viên</button>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive" style="max-height: 400px; overflow-y: auto;">
                            <table class="table table-bordered table-hover table-striped mb-0">
                                <thead class="table-primary sticky-top">
                                    <tr class="text-center">
                                        <th>Mã  thành viên</th>
                                        <th>Tên  thành viên</th>
                                        <th>Kỹ năng</th>
                                        <th>Trình độ kỹ năng</th>
                                        <th>Điểm tải</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody class="align-middle text-center text-capitalize text-nowrap">
                                    <tr class="text-center">
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>Lập trình Vue.js</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV002</td>
                                        <td>Trần Thị Bình</td>
                                        <td>Thiết kế UI/UX</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td class="text-danger"><b>Bận</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV003</td>
                                        <td>Phạm Minh Quân</td>
                                        <td>Kiểm thử phần mềm</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV004</td>
                                        <td>Nguyễn Thị Huyền</td>
                                        <td>Quản lý dự án</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV005</td>
                                        <td>Đặng Văn Nam</td>
                                        <td>Phân tích dữ liệu</td>
                                        <td class="text-primary"><b>Thấp</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV006</td>
                                        <td>Phan Thị Lan</td>
                                        <td>Quản trị hệ thống</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-danger"><b>Bận</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV007</td>
                                        <td>Trịnh Thanh Hòa</td>
                                        <td>Thiết kế Frontend</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV008</td>
                                        <td>Hà Thị Minh</td>
                                        <td>Hỗ trợ người dùng</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV009</td>
                                        <td>Võ Văn Trung</td>
                                        <td>DevOps</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td class="text-danger"><b>Bận</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>TV010</td>
                                        <td>Ngô Thị Hạnh</td>
                                        <td>Phân tích hệ thống</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-success"><b>Rảnh</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-2 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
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
                        <div class="mt-2"><b>Bạn có chắc muốn xóa thành viên này không !</b></div>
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
        <!-- Modal update-->
        <div class="modal-lg modal fade" id="update" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title text-white" id="themmoiLabel">
                            <i class="fa-solid fa-file-pen"></i> Cập nhật thành viên
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row gx-3">
                            <div class="col-lg-6">

                                <label class="mt-2"><b>Mã thành viên</b></label>
                                <input type="text" class="form-control" placeholder="">

                                <label class="mt-2"><b>Tên thành viên</b></label>
                                <input type="text" class="form-control" placeholder="">

                                <label class="mt-2"><b>Kỹ năng</b></label>
                                <input type="text" class="form-control" placeholder="">

                            </div>
                            <div class="col-lg-6">
                                <label class="mt-2"><b>Trình độ kỹ năng</b></label>
                                <select class="form-select">
                                    <option selected>Chọn trình độ kỹ năng</option>
                                    <option value="cao">Cao</option>
                                    <option value="trung binh">Trung bình</option>
                                    <option value="thap">Thấp</option>
                                </select>

                                <label class="mt-2"><b>Điểm tải</b></label>
                                <select class="form-select">
                                    <option selected>Chọn trạng thái tải</option>
                                    <option value="normal">Rảnh</option>
                                    <option value="busy">Bận</option>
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
        <!-- Modal them moi-->
        <div class="modal-lg modal fade" id="themmoi" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header bg-warning text-white">
                        <h5 class="modal-title text-white" id="themmoiLabel">
                            <i class="fa-solid fa-folder-plus"></i> Thêm thành viên
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row gx-3">
                            <div class="col-lg-6">

                                <label class="mt-2"><b>Tên thành viên</b></label>
                                <input type="text" class="form-control" placeholder="Nhập tên thành viên">

                                <label class="mt-2"><b>Kỹ năng</b></label>
                                <input type="text" class="form-control" placeholder="Nhập kỹ năng">
                            </div>
                            <div class="col-lg-6">
                                <label class="mt-2"><b>Trình độ kỹ năng</b></label>
                                <select class="form-select">
                                    <option selected>Chọn trình độ kỹ năng</option>
                                    <option value="cao">Cao</option>
                                    <option value="trung binh">Trung bình</option>
                                    <option value="thap">Thấp</option>
                                </select>

                                <label class="mt-2"><b>Điểm tải</b></label>
                                <select class="form-select">
                                    <option selected>Chọn trạng thái tải</option>
                                    <option value="normal">Rảnh</option>
                                    <option value="busy">Bận</option>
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
    </div>
</template>
<script>
import axios from 'axios';
export default {
    data() {
        return {
            list_nha_cung_cap: [],
            edit_nha_cung_cap: {},
            delete_nha_cung_cap: {},
            nha_cung_cap: {
                ten: '',
                so_dien_thoai: '',
                email: '',
                dia_chi: '',
                ma_so_thue: '',
                ghi_chu: ''
            }
        }
    },
    created() {
        this.loadNhaCungCap(); //Gọi hàm để tải danh sách nhà cung cấp khi compoment được tạo
    },
    methods: {
        loadNhaCungCap() {
            axios.get('http://127.0.0.1:8000/api/admin/nha-cung-cap')
                .then(response => {
                    this.list_nha_cung_cap = response.data.data;
                })
                .catch(error => {
                    console.error('Lỗi khi tải danh sách Nhà Cung Cấp: ', error);
                })
        },
        suaNhaCungCap() {
            axios.put('http://127.0.0.1:8000/api/admin/nha-cung-cap/update', this.edit_nha_cung_cap)
                .then(response => {
                    if (response.data.status) {
                        this.$toast.success(`<div style="text-align:left"><strong>✅ Thành công!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                        this.loadNhaCungCap();
                    } else {
                        this.$toast.error(`<div style="text-align:left"><strong>❌ Lỗi!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                    }
                })
                .catch(error => {
                    if (error.response && error.response.data && error.response.data.errors) {
                        const errors = error.response.data.errors;
                        const items = Object.values(errors).flat().map(msg => `<li>${msg}</li>`).join('');
                        const messages = `<div style="text-align:left"><strong>⚠️ Vui lòng kiểm tra lại:</strong><ul style="margin:6px 0 0 0;padding-left:18px">${items}</ul></div>`;
                        this.$toast.error(messages);
                    } else {
                        this.$toast.error('Đã xảy ra lỗi khi cập nhật Nhà Cung Cấp.');
                    }
                })
        },
        themNhaCC() {
            axios.post('http://127.0.0.1:8000/api/admin/nha-cung-cap/create', this.nha_cung_cap)
                .then(response => {
                    if (response.data.status) {
                        this.loadNhaCungCap();
                        this.nha_cung_cap = {
                            ten: '',
                            so_dien_thoai: '',
                            email: '',
                            dia_chi: '',
                            ma_so_thue: '',
                            ghi_chu: ''
                        }
                        this.$toast.success(`<div style="text-align:left"><strong>✅ Thành công!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                    } else {
                        this.$toast.error(`<div style="text-align:left"><strong>❌ Lỗi!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                    }
                })
                .catch(error => {
                    if (error.response && error.response.data && error.response.data.errors) {
                        const errors = error.response.data.errors;
                        const items = Object.values(errors).flat().map(msg => `<li>${msg}</li>`).join('');
                        const messages = `<div style="text-align:left"><strong>⚠️ Vui lòng kiểm tra lại:</strong><ul style="margin:6px 0 0 0;padding-left:18px">${items}</ul></div>`;
                        this.$toast.error(messages);
                    } else {
                        this.$toast.error('Đã xảy ra lỗi khi thêm mới Nhà Cung Cấp.');
                    }
                })
        },
        xoaNhaCungCap() {
            axios.delete('http://127.0.0.1:8000/api/admin/nha-cung-cap/delete/' + this.delete_nha_cung_cap.id)
                .then(response => {
                    if (response.data.status) {
                        this.loadNhaCungCap();
                        this.$toast.success(`<div style="text-align:left"><strong>✅ Thành công!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                    } else {
                        this.$toast.error(`<div style="text-align:left"><strong>❌ Lỗi!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                    }
                })
                .catch(error => {
                    if (error.response && error.response.data && error.response.data.errors) {
                        const errors = error.response.data.errors;
                        const items = Object.values(errors).flat().map(msg => `<li>${msg}</li>`).join('');
                        const messages = `<div style="text-align:left"><strong>⚠️ Vui lòng kiểm tra lại:</strong><ul style="margin:6px 0 0 0;padding-left:18px">${items}</ul></div>`;
                        this.$toast.error(messages);
                    } else {
                        this.$toast.error('Đã xảy ra lỗi khi xóa Nhà Cung Cấp.');
                    }
                })
        }
    }
}
</script>
<style></style>