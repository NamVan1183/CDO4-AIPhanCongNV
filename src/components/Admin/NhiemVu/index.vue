<template>
    <div>
        <div class="row">
            <div class="card" style="width: 100%;">
                <div class="card-body">
                    <h2 class="text-center text-primary mb-3"><b><i>QUẢN LÝ NHIỆM VỤ</i></b></h2>
                    <div class="d-flex justify-content-center">
                        <div class="d-flex flex-row mb-3">
                            <div class="p-2">
                                <label class="form-label mb-1 mt-2"><b>Chọn dự án: </b></label>
                            </div>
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

            <div class="co-lg-12">
                <div class="card">
                    <div class="card-header bg-primary align-items-center">
                        <div class="row">
                            <div class="col-lg-6 text-center d-flex align-items-center">
                                <h5 class=" text-white mb-0">DANH SÁCH NHIỆM VỤ</h5>
                                <button type="button" class="mt-1 ms-3 btn btn-warning" data-bs-toggle="modal"
                                    data-bs-target="#themmoi"><i class="fa-solid fa-folder-plus"></i>Thêm nhiệm vụ
                                </button>
                            </div>
                            <div class="mt-2 col-lg-3 text-white">
                                <div class="d-flex align-items-center">
                                    <div class="ms-5 me-2">
                                        Xắp sếp theo:
                                    </div>
                                    <div>
                                        <button type="button" class="btn btn-secondary">
                                            Độ khó tăng dần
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
                                            <option selected>Trạng thái</option>
                                            <option value="1">Hoàn thành</option>
                                            <option value="2">Tạm ngưng</option>
                                            <option value="3">Đã hủy</option>
                                            <option value="4">Đang làm</option>
                                        </select>
                                    </div>
                                    <div class="ms-4">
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
                                        <th>Mã nhiệm vụ</th>
                                        <th>Tên nhiệm vụ</th>
                                        <th>Trạng thái</th>
                                        <th>Độ ưu tiên</th>
                                        <th>Ngày bắt đầu</th>
                                        <th>Ngày kết thúc</th>
                                        <th>Ngày tạo</th>
                                        <th>Độ khó</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody class="align-middle text-center text-capitalize text-nowrap">
                                    <tr class="text-center">
                                        <td>NV001</td>
                                        <td>Database</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>1</td>
                                        <td>01/05/2025</td>
                                        <td>01/07/2025</td>
                                        <td>01/05/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-info" data-bs-toggle="modal"
                                                    data-bs-target="#info"><i
                                                        class="fa-solid fa-circle-info"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>NV001</td>
                                        <td>Database</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>1</td>
                                        <td>01/05/2025</td>
                                        <td>01/07/2025</td>
                                        <td>01/05/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-info" data-bs-toggle="modal"
                                                    data-bs-target="#info"><i
                                                        class="fa-solid fa-circle-info"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>NV001</td>
                                        <td>Database</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>1</td>
                                        <td>01/05/2025</td>
                                        <td>01/07/2025</td>
                                        <td>01/05/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-info" data-bs-toggle="modal"
                                                    data-bs-target="#info"><i
                                                        class="fa-solid fa-circle-info"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>NV001</td>
                                        <td>Database</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>1</td>
                                        <td>01/05/2025</td>
                                        <td>01/07/2025</td>
                                        <td>01/05/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-info" data-bs-toggle="modal"
                                                    data-bs-target="#info"><i
                                                        class="fa-solid fa-circle-info"></i></button>
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="text-center">
                                        <td>NV001</td>
                                        <td>Database</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>1</td>
                                        <td>01/05/2025</td>
                                        <td>01/07/2025</td>
                                        <td>01/05/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td style="width: 170px;">
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                    data-bs-target="#update"><i
                                                        class="fa-regular fa-pen-to-square"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                    data-bs-target="#delete"><i
                                                        class="fa-regular fa-trash-can"></i></button>
                                            </span>
                                            <span><button style="width: 50px;" type="button"
                                                    class="btn btn-outline-info" data-bs-toggle="modal"
                                                    data-bs-target="#info"><i
                                                        class="fa-solid fa-circle-info"></i></button>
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
    </div>
    <!-- Modal delete-->
    <div class="modal fade" id="delete" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header bg-danger text-white">
                    <h5 class="modal-title text-white" id="themmoiLabel">
                        <i class="fa-regular fa-trash-can"></i> Xóa nhiệm vụ
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body text-center">
                    <i class="fa-solid fa-triangle-exclamation fa-4x text-danger"></i>
                    <div class="mt-2"><b>Bạn có chắc muốn xóa nhiệm vụ này không !</b></div>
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
    <div class="modal fade" id="update" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
            <div class="modal-content">
                <div class="modal-header bg-primary text-white">
                    <h5 class="modal-title text-white" id="themmoiLabel">
                        <i class="fa-solid fa-file-pen"></i> Chỉnh sửa nhiệm vụ
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row gx-3">
                        <div class="col-lg-6">

                            <label class="mt-2"><b>Tên nhiệm vụ</b></label>
                            <input type="text" class="form-control" placeholder="">

                            <label class="mt-2"><b>Trạng thái</b></label>
                            <select class="form-select">
                                <option selected>Chọn trạng thái</option>
                                <option value="hoan-thanh">Hoàn thành</option>
                                <option value="dang-lam">Đang làm</option>
                                <option value="cho-duyet">Tạm ngưng</option>
                            </select>
                            <div class="row g-2 mb-3 mt-2">
                                <div class="col">
                                    <label><b>Ngày bắt đầu</b></label>
                                    <input type="date" class="form-control">
                                </div>
                                <div class="col">
                                    <label><b>Ngày kết thúc</b></label>
                                    <input type="date" class="form-control">
                                </div>
                            </div>

                        </div>
                        <div class="col-lg-6">
                            <label class="mt-2"><b>Kỹ năng yêu cầu</b></label>
                            <select class="form-select">
                                <option selected>Chọn kỹ năng</option>
                                <option value="cao">Cao</option>
                                <option value="trung-binh">Trung bình</option>
                                <option value="thap">Thấp</option>
                            </select>
                            <label class="mt-2"><b>Độ khó</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ khó</option>
                                <option value="de">Dễ</option>
                                <option value="trung-binh">Trung bình</option>
                                <option value="kho">Khó</option>
                            </select>

                            <label class="mt-2"><b>Mô tả nhiệm vụ</b></label>
                            <textarea class="form-control" rows="5" placeholder=""></textarea>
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
    <!-- Modal info-->
    <div class="modal fade" id="info" tabindex="-1" aria-labelledby="infoLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
            <div class="modal-content">
                <div class="modal-header bg-info text-white">
                    <h5 class="modal-title text-white" id="infoLabel">
                        <i class="fa-solid fa-circle-info me-1"></i> Thông tin nhiệm vụ
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body" style="max-height: 500px; overflow-y: auto;">
                    <div class="row gx-2">
                        <div class="col-lg-6">
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-hashtag me-1"></i>Mã nhiệm vụ</h6>
                                    <p class="card-text"
                                        style="font-size: 0.95rem; margin-bottom: 0; font-weight: bold;">NV001</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-tag me-1"></i>Tên nhiệm vụ</h6>
                                    <p class="card-text" style="font-size: 0.95rem; margin-bottom: 0;">Database</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-user-tie me-1"></i>Người phụ trách</h6>
                                    <p class="card-text" style="font-size: 0.95rem; margin-bottom: 0;">Nguyễn Văn An</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-calendar-days me-1"></i>Thời gian</h6>
                                    <p class="card-text" style="font-size: 0.9rem; margin-bottom: 0;"><strong>Bắt
                                            đầu:</strong> 01/05/2025<br><strong>Kết thúc:</strong> 01/07/2025</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-temperature-half me-1"></i>Trạng thái</h6>
                                    <p class="card-text" style="font-size: 0.95rem; margin-bottom: 0;"><b
                                            class="text-success">Đang làm</b></p>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-exclamation-triangle me-1"></i>Độ khó</h6>
                                    <p class="card-text" style="margin-bottom: 0;"><span class="badge bg-warning">Trung
                                            bình</span></p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-file-alt me-1"></i>Mô tả nhiệm vụ</h6>
                                    <p class="card-text"
                                        style="font-size: 0.9rem; margin-bottom: 0; max-height: 80px; overflow-y: auto;">
                                        Phát triển và tối ưu hóa cơ sở dữ liệu cho hệ thống quản lý dự án, bao gồm thiết
                                        kế schema, viết queries và đảm bảo hiệu suất.</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i class="fa-solid fa-splotch"></i>Kỹ năng yêu cầu</h6>
                                        <p>
                                            <div>- A</div>
                                            <div>- B</div>
                                            <div>- C</div>
                                            <div>- D</div>
                                        </p>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        <i class="fa-solid fa-times me-1"></i>Đóng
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
                        <i class="fa-solid fa-folder-plus"></i> Thêm nhiệm vụ
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row gx-3">
                        <div class="col-lg-6">


                            <label class="mt-2"><b>Tên nhiệm vụ</b></label>
                            <input type="text" class="form-control" placeholder="Nhập tên nhiệm vụ">
                            <label class="mt-2"><b>Trạng thái</b></label>
                            <select class="form-select">
                                <option selected>Chọn trạng thái</option>
                                <option value="1">Đang làm</option>
                                <option value="2">Hoàn thành</option>
                                <option value="3">Tạm ngưng</option>
                            </select>
                            <div class="row g-2 mb-3 mt-2">
                                <div class="col">
                                    <label><b>Ngày bắt đầu</b></label>
                                    <input type="date" class="form-control">
                                </div>
                                <div class="col">
                                    <label><b>Ngày kết thúc</b></label>
                                    <input type="date" class="form-control">
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <label class="mt-2"><b>Kỹ năng yêu cầu</b></label>
                            <select class="form-select">
                                <option selected>Chọn kỹ năng</option>
                                <option value="cao">Cao</option>
                                <option value="trung-binh">Trung bình</option>
                                <option value="thap">Thấp</option>
                            </select>

                            <label class="mt-2"><b>Độ khó</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ khó</option>
                                <option value="de">Dễ</option>
                                <option value="trung-binh">Trung bình</option>
                                <option value="kho">Khó</option>
                            </select>

                            <label class="mt-2"><b>Mô tả nhiệm vụ</b></label>
                            <textarea class="form-control" rows="4" placeholder="Nhập mô tả nhiệm vụ"></textarea>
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
</template>
<script>
export default {

}
</script>
<style></style>