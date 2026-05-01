<template>
    <div>
        <div class="row">
            <h2 class="text-center text-primary mb-3"><b><i>QUẢN LÝ NHIỆM VỤ</i></b></h2>
            <div class="col-lg-12">
                <div class="card">
                    <div class="card-header text-center bg-primary">
                        <h5 class="text-white mb-0">BỘ LỌC NHIỆM VỤ</h5>
                    </div>
                    <div class="card-body">
                        <div class="row g-2 align-items-end mb-3">

                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Tên nhiệm vụ</b></label>
                                <input type="text" class="form-control" placeholder="Nhập tên nhiệm vụ">
                            </div>

                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Từ ngày</b></label>
                                <input type="date" class="form-control" placeholder="Nhập ngày bắt đầu">
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Đến ngày</b></label>
                                <input type="date" class="form-control" placeholder="Nhập ngày kết thúc">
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
            <div class="co-lg-12">
                <div class="card">
                    <div class="card-header bg-primary d-flex align-items-center">
                        <div style="min-width: 170px;"></div>
                        <div class="flex-fill text-center">
                            <h5 class="text-white mb-0">DANH SÁCH NHIỆM VỤ</h5>
                        </div>
                        <div class="d-flex gap-2" style="min-width: 170px; justify-content: flex-end;">

                            <button type="button" class="btn btn-warning" data-bs-toggle="modal"
                                data-bs-target="#themmoi"><i class="fa-solid fa-folder-plus"></i>Thêm nhiệm vụ</button>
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
                                        <th>Ngày bắt đầu</th>
                                        <th>Ngày kết thúc</th>
                                        <th>Kỹ năng yêu cầu</th>
                                        <th>Độ khó</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody class="align-middle text-center text-capitalize text-nowrap">
                                    <tr class="text-center">
                                        <td>NV001</td>
                                        <td>Database</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>01/05/2025</td>
                                        <td>01/07/2025</td>
                                        <td class="text-danger"><b>Cao</b></td>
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
                                        <td>NV002</td>
                                        <td>Frontend UI</td>
                                        <td class="text-warning"><b>Chờ duyệt</b></td>
                                        <td>15/05/2025</td>
                                        <td>15/08/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
                                        <td class="text-primary"><b>Thấp</b></td>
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
                                        <td>NV003</td>
                                        <td>API Development</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>01/06/2025</td>
                                        <td>01/09/2025</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-danger"><b>Cao</b></td>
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
                                        <td>NV004</td>
                                        <td>Testing</td>
                                        <td class="text-danger"><b>Quá hạn</b></td>
                                        <td>01/04/2025</td>
                                        <td>01/06/2025</td>
                                        <td class="text-warning"><b>Trung bình</b></td>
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
                                        <td>NV005</td>
                                        <td>Documentation</td>
                                        <td class="text-info"><b>Hoàn thành</b></td>
                                        <td>01/03/2025</td>
                                        <td>15/04/2025</td>
                                        <td class="text-primary"><b>Thấp</b></td>
                                        <td class="text-primary"><b>Thấp</b></td>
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
                                        <td>NV006</td>
                                        <td>Mobile App</td>
                                        <td class="text-success"><b>Đang làm</b></td>
                                        <td>01/07/2025</td>
                                        <td>01/10/2025</td>
                                        <td class="text-danger"><b>Cao</b></td>
                                        <td class="text-danger"><b>Cao</b></td>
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
                                        <td>NV007</td>
                                        <td>Security Audit</td>
                                        <td class="text-warning"><b>Chờ duyệt</b></td>
                                        <td>15/06/2025</td>
                                        <td>15/07/2025</td>
                                        <td class="text-danger"><b>Cao</b></td>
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

                            <label class="mt-2"><b>Mã nhiệm vụ</b></label>
                            <input type="text" class="form-control" placeholder="">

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
                                            class="fa-solid fa-brain me-1"></i>Kỹ năng yêu cầu</h6>
                                    <p class="card-text" style="margin-bottom: 0;"><span
                                            class="badge bg-danger">Cao</span></p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-exclamation-triangle me-1"></i>Độ khó</h6>
                                    <p class="card-text" style="margin-bottom: 0;"><span class="badge bg-warning">Trung
                                            bình</span></p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm" style="padding: 0.5rem; height: 200px;">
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
                            <label class="mt-2"><b>Mã nhiệm vụ</b></label>
                            <input type="text" class="form-control" placeholder="Nhập mã nhiệm vụ">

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