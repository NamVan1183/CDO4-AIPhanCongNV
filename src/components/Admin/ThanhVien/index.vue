<template>
    <div>
        <div class="row">
            <div class="card" style="width: 100%;">
                <div class="card-body">
                    <h2 class="text-center text-primary mb-3"><b><i>ĐỘI NGŨ</i></b></h2>
                    <div class="d-flex justify-content-center">
                        <div class="d-flex flex-row mb-3">
                            <div class="p-2"><label class="form-label mb-1 mt-2"><b>Chọn dự án: </b></label></div>
                            <div class="p-2">
                                <select style="width: 800px;" class="form-select" aria-label="Default select example">
                                    <option selected>Dự án thi công xây dựng</option>
                                    <option value="1">Dự án phát triển phần mềm</option>
                                    <option value="2">Dự án thiết kế đồ họa</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
           
            <div class="col-lg-12 col-md-12">
                <div class="card">
                    <div class="card-header bg-primary align-items-center">
                        <div class="row">
                            <div class="col-lg-5 text-center d-flex align-items-center">
                                <h5 class=" text-white mb-0">DANH SÁCH THÀNH VIÊN</h5>
                                <button type="button" class="mt-1 ms-3 btn btn-warning" data-bs-toggle="modal"
                                    data-bs-target="#themmoi"><i class="fa-solid fa-folder-plus"></i>Thêm thành viên
                                </button>
                            </div>
                            <div class=" mt-2 col-lg-4 text-white">

                                <div class=" d-flex justify-content-end">
                                    <div class="mt-2 ms-5 me-2">
                                        Xắp sếp theo:
                                    </div>
                                    <div>
                                        <button type="button" class="btn btn-secondary">
                                            Số lượng nhiệm vụ
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-2 col-lg-3">
                                <div class="d-flex align-items-center text-white">
                                    <div class="me-2">
                                        Lọc theo:
                                    </div>
                                    <div>
                                        <select class="form-select" aria-label="Default select example">
                                            <option selected>Rảnh</option>
                                            <option value="1">Bận</option>
                                        </select>
                                    </div>

                                    <div class="ms-5">
                                        <button type="button" class="btn btn-warning"><i
                                                class="fa-solid fa-arrows-rotate"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive" style="max-height: 400px; overflow-y: auto;">
                            <table class="table table-bordered table-hover table-striped mb-0">
                                <thead class="table-primary sticky-top">
                                    <tr class="text-center">
                                        <th>Mã đội ngũ</th>
                                        <th>Mã thành viên</th>
                                        <th>Tên thành viên</th>
                                        <th>Số lượng nhiệm vụ</th>
                                        <th>Trình độ kỹ năng</th>
                                        <th>Điểm tải</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody class="align-middle text-center text-capitalize text-nowrap">
                                    <tr class="text-center">
                                        <td>DN001</td>
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>5</td>
                                        <td>Lập trình Vue.js</td>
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
                                        <td>DN001</td>
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>5</td>
                                        <td>Lập trình Vue.js</td>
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
                                        <td>DN001</td>
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>5</td>
                                        <td>Lập trình Vue.js</td>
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
                                        <td>DN001</td>
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>5</td>
                                        <td>Lập trình Vue.js</td>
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
                                        <td>DN001</td>
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>5</td>
                                        <td>Lập trình Vue.js</td>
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
                                        <td>DN001</td>
                                        <td>TV001</td>
                                        <td>Nguyễn Văn An</td>
                                        <td>5</td>
                                        <td>Lập trình Vue.js</td>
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