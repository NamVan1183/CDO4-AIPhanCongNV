<template>
    <div>
        <div class="row">
            <h2 class="text-center text-primary mb-3"><b><i>QUẢN LÝ DỰ ÁN</i></b></h2>
            <div class="col-lg-12 col-md-12">
                <div class="card">
                    <div class="card-header text-center bg-primary">
                        <h5 class="text-white mb-0">BỘ LỌC DỰ ÁN</h5>
                    </div>
                    <div class="card-body">
                        <div class="row g-2 align-items-end mb-3">
                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Tên dự án</b></label>
                                <input type="text" class="form-control" placeholder="Nhập tên dự án">
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 col-lg">
                                <label class="form-label mb-1"><b>Trạng thái</b></label>
                                <select class="form-select" aria-label="Default select example">
                                    <option selected>Đang làm</option>
                                    <option value="1">Hoàn thành</option>
                                    <option value="2">Tạm ngưng</option>
                                    <option value="3">Đã hủy</option>
                                </select>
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
            <div class="col">
                <div class="col-lg-12 col-md-12">
                    <div class="card">
                        <div class="card-header bg-primary d-flex align-items-center">
                            <div style="min-width: 170px;"></div>
                            <div class="flex-fill text-center">
                                <h5 class="text-white mb-0">DANH SÁCH DỰ ÁN</h5>
                            </div>
                            <div class="d-flex gap-2" style="min-width: 170px; justify-content: flex-end;">

                                <button type="button" class="btn btn-warning" data-bs-toggle="modal"
                                    data-bs-target="#themmoi"><i class="fa-solid fa-folder-plus"></i>Thêm dự án</button>
                            </div>
                        </div>
                        <div class="card-body p-0">
                            <div class="table-responsive" style="max-height: 400px; overflow-y: auto;">
                                <table class="table table-bordered table-hover table-striped mb-0">
                                    <thead class="table-primary sticky-top">
                                        <tr class="text-center">
                                            <th>Mã dự án</th>
                                            <th>Tên dự án</th>
                                            <th>Quản lý phụ trách</th>
                                            <th>Trạng thái</th>
                                            <th>Ngày bắt đầu</th>
                                            <th>Ngày kết thúc</th>
                                            <th>Tiến độ</th>
                                            <th>Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody class="align-middle text-center text-capitalize text-nowrap">
                                        <tr class="text-center">
                                            <td>DA001</td>
                                            <td>javascript</td>
                                            <td>Nguyễn Văn An</td>
                                            <td class="text-success"><b>Hoàn thành</b></td>
                                            <td>12/4/2023</td>
                                            <td>12/5/2023</td>
                                            <td>100%</td>
                                            <td style="width: 170px;">
                                                <!-- 3 Nút nè -->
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
                                            <td>DA002</td>
                                            <td>hệ thống CRM</td>
                                            <td>Trần Thị Bình</td>
                                            <td class="text-warning"><b>Đang làm</b></td>
                                            <td>01/01/2024</td>
                                            <td>30/06/2024</td>
                                            <td>45%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA003</td>
                                            <td>ứng dụng mobile</td>
                                            <td>Phạm Minh Quân</td>
                                            <td class="text-primary"><b>Tạm ngưng</b></td>
                                            <td>15/02/2024</td>
                                            <td>15/08/2024</td>
                                            <td>20%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA004</td>
                                            <td>website thương mại</td>
                                            <td>Nguyễn Thị Huyền</td>
                                            <td class="text-success"><b>Hoàn thành</b></td>
                                            <td>10/11/2023</td>
                                            <td>10/02/2024</td>
                                            <td>100%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA005</td>
                                            <td>portal nhân sự</td>
                                            <td>Đặng Văn Nam</td>
                                            <td class="text-success"><b>Hoàn thành</b></td>
                                            <td>05/12/2023</td>
                                            <td>05/04/2024</td>
                                            <td>100%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA006</td>
                                            <td>hệ thống báo cáo</td>
                                            <td>Vũ Thị Lan</td>
                                            <td class="text-danger"><b>Đã hủy</b></td>
                                            <td>20/03/2024</td>
                                            <td>20/04/2024</td>
                                            <td>0%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA006</td>
                                            <td>hệ thống báo cáo</td>
                                            <td>Vũ Thị Lan</td>
                                            <td class="text-danger"><b>Đã hủy</b></td>
                                            <td>20/03/2024</td>
                                            <td>20/04/2024</td>
                                            <td>0%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA006</td>
                                            <td>hệ thống báo cáo</td>
                                            <td>Vũ Thị Lan</td>
                                            <td class="text-danger"><b>Đã hủy</b></td>
                                            <td>20/03/2024</td>
                                            <td>20/04/2024</td>
                                            <td>0%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
                                            </td>
                                        </tr>
                                        <tr class="text-center">
                                            <td>DA006</td>
                                            <td>hệ thống báo cáo</td>
                                            <td>Vũ Thị Lan</td>
                                            <td class="text-danger"><b>Đã hủy</b></td>
                                            <td>20/03/2024</td>
                                            <td>20/04/2024</td>
                                            <td>0%</td>
                                            <td style="width: 170px;">
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-primary" data-bs-toggle="modal"
                                                        data-bs-target="#update"><i
                                                            class="fa-regular fa-pen-to-square"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="me-1 btn btn-outline-danger" data-bs-toggle="modal"
                                                        data-bs-target="#delete"><i
                                                            class="fa-regular fa-trash-can"></i></button></span>
                                                <span><button style="width: 50px;" type="button"
                                                        class="btn btn-outline-info" data-bs-toggle="modal"
                                                        data-bs-target="#info"><i
                                                            class="fa-solid fa-circle-info"></i></button></span>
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
    </div>
    <!-- Modal delete-->
    <div class="modal fade" id="delete" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header bg-danger text-white">
                    <h5 class="modal-title text-white" id="themmoiLabel">
                        <i class="fa-regular fa-trash-can"></i> Xóa dự án
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body text-center">
                    <i class="fa-solid fa-triangle-exclamation fa-4x text-danger"></i>
                    <div class="mt-2"><b>Bạn có chắc muốn xóa dự án này không !</b></div>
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
                        <i class="fa-solid fa-file-pen"></i> Chỉnh sửa dự án
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row gx-3">
                        <div class="col-lg-6">

                            <label class="mt-2"><b>Mã dự án</b></label>
                            <input type="text" class="form-control" placeholder="">

                            <label class="mt-2"><b>Tên dự án</b></label>
                            <input type="text" class="form-control" placeholder="">

                            <label class="mt-2"><b>Quản lý phụ trách</b></label>
                            <input type="text" class="form-control" placeholder="">
                            <label class="mt-2"><b>Trạng thái</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ khó</option>
                                <option value="1">Dễ</option>
                                <option value="2">Trung bình</option>
                                <option value="3">Khó</option>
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
                            <label class="mt-2"><b>Tiến độ</b></label>
                            <input type="text" class="form-control" placeholder="">
                            <label class="mt-2"><b>Độ ưu tiên</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ ưu tiên</option>
                                <option value="cao">Cao</option>
                                <option value="trung binh">Trung bình</option>
                                <option value="thap">Thấp</option>
                            </select>
                            <label class="mt-2"><b>Độ khó dự án</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ khó</option>
                                <option value="1">Dễ</option>
                                <option value="2">Trung bình</option>
                                <option value="3">Khó</option>
                            </select>

                            <label class="mt-2"><b>Mô tả dự án</b></label>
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
    <!-- Modal them moi-->
    <div class="modal fade" id="themmoi" tabindex="-1" aria-labelledby="themmoiLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
            <div class="modal-content">
                <div class="modal-header bg-warning text-white">
                    <h5 class="modal-title text-white" id="themmoiLabel">
                        <i class="fa-solid fa-folder-plus"></i> Thêm Dự Án
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row gx-3">
                        <div class="col-lg-6">
                            <label class="mt-2"><b>Tên dự án</b></label>
                            <input type="text" class="form-control" placeholder="Nhập tên dự án">

                            <label class="mt-2"><b>Quản lý phụ trách</b></label>
                            <input type="text" class="form-control" placeholder="Nhập tên quản lý phụ trách">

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
                            <div class="card" style="width: 100%; height: 250px;">
                                <div class="card-header bg-light">
                                    <i class="fa-solid fa-list"></i> Danh sách các nhiệm vụ
                                </div>
                                <div class="card-body p-0 mt-2" style="overflow-y: auto;">
                                    <ul class="list-group list-group-flush">
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Testing</span>
                                        </li>
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Frontend</span>
                                        </li>
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Backend</span>
                                        </li>
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Design</span>
                                        </li>
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Documentation</span>
                                        </li>
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Bug Fixing</span>
                                        </li>
                                        <li class="list-group-item d-flex align-items-center">
                                            <input class="form-check-input mb-2 me-3" type="checkbox">
                                            Nhiệm vụ: <span class="text-primary ms-2">  Analysis</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <label class="mt-2"><b>Độ ưu tiên</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ ưu tiên</option>
                                <option value="cao">Cao</option>
                                <option value="trung binh">Trung bình</option>
                                <option value="thap">Thấp</option>
                            </select>

                            <label class="mt-2"><b>Độ khó dự án</b></label>
                            <select class="form-select">
                                <option selected>Chọn độ khó</option>
                                <option value="de">Dễ</option>
                                <option value="trung binh">Trung bình</option>
                                <option value="kho">Khó</option>
                            </select>

                            <label class="mt-2"><b>Mô tả dự án</b></label>
                            <textarea class="form-control" rows="5" placeholder="Nhập mô tả dự án"></textarea>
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
                        <i class="fa-solid fa-circle-info me-1"></i> Thông tin dự án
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
                                            class="fa-solid fa-hashtag me-1"></i>Mã dự án</h6>
                                    <p class="card-text"
                                        style="font-size: 0.95rem; margin-bottom: 0; font-weight: bold;">DA001</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-tag me-1"></i>Tên dự án</h6>
                                    <p class="card-text" style="font-size: 0.95rem; margin-bottom: 0;">Hệ thống quản lý
                                        dự án</p>
                                </div>
                            </div>

                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-user-tie me-1"></i>Quản lý phụ trách</h6>
                                    <p class="card-text" style="font-size: 0.95rem; margin-bottom: 0;">Nguyễn Văn An</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-calendar-days me-1"></i>Thời gian</h6>
                                    <p class="card-text" style="font-size: 0.9rem; margin-bottom: 0;"><strong>Bắt
                                            đầu:</strong> 12/04/2023<br><strong>Kết thúc:</strong> 12/05/2023</p>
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
                                            class="fa-solid fa-hashtag me-1"></i>Tên nhiệm vụ</h6>
                                    <p class="card-text"
                                        style="font-size: 0.95rem; margin-bottom: 0; font-weight: bold;">Frontend UI</p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-exclamation-triangle me-1"></i>Độ ưu tiên</h6>
                                    <p class="card-text" style="margin-bottom: 0;"><span
                                            class="badge bg-danger">Cao</span></p>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-brain me-1"></i>Độ khó dự án</h6>
                                    <p class="card-text" style="margin-bottom: 0;"><span class="badge bg-warning">Trung
                                            bình</span></p>
                                </div>
                            </div>

                            <div class="card border-0 shadow-sm mb-2" style="padding: 0.5rem;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-chart-line me-1"></i>Tiến độ</h6>
                                    <div class="progress" style="height: 18px; margin-bottom: 0;">
                                        <div class="progress-bar bg-success" role="progressbar"
                                            style="width: 100%; font-size: 0.8rem;" aria-valuenow="100"
                                            aria-valuemin="0" aria-valuemax="100">100%</div>
                                    </div>
                                </div>
                            </div>
                            <div class="card border-0 shadow-sm" style="height:115px;">
                                <div class="card-body" style="padding: 0.75rem;">
                                    <h6 class="card-title text-primary"
                                        style="font-size: 0.95rem; margin-bottom: 0.25rem;"><i
                                            class="fa-solid fa-file-alt me-1"></i>Mô tả dự án</h6>
                                    <p class="card-text"
                                        style="font-size: 0.9rem; margin-bottom: 0; max-height: 80px; overflow-y: auto;">
                                        Dự án phát triển hệ thống quản lý dự án toàn diện, bao gồm các module quản lý
                                        nhiệm vụ, theo dõi tiến độ và báo cáo.</p>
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
</template>

<script>
import axios from 'axios';

export default {
    data() {
        return {
            list_chuc_vu: [],
            chuc_vu: {
                ten_chuc_vu: '',
                slug_chuc_vu: '',
                tinh_trang: 1,
                mo_ta: ''
            },
            edit_chuc_vu: {},
            delete_chuc_vu: {}
        }
    },
    created() {
        this.loadChucVu();
    },
    methods: {
        loadChucVu() {
            axios.get('http://127.0.0.1:8000/api/admin/chuc-vu')
                .then(response => {
                    this.list_chuc_vu = response.data.data;
                })
                .catch(error => {
                    console.error('Lỗi khi tải danh sách Chức Vụ: ', error);
                })
        },
        themMoi() {
            axios.post('http://127.0.0.1:8000/api/admin/chuc-vu/create', this.chuc_vu)
                .then(response => {
                    if (response.data.status) {
                        this.loadChucVu();
                        this.chuc_vu = {
                            ten_chuc_vu: '',
                            slug_chuc_vu: '',
                            tinh_trang: 1,
                            mo_ta: ''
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
                        this.$toast.error('Đã xảy ra lỗi khi thêm mới Chức Vụ.');
                    }
                })
        },
        suaChucVu() {
            axios.put('http://127.0.0.1:8000/api/admin/chuc-vu/update', this.edit_chuc_vu)
                .then(response => {
                    if (response.data.status) {
                        this.$toast.success(`<div style="text-align:left"><strong>✅ Thành công!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                        this.loadChucVu();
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
                        this.$toast.error('Đã xảy ra lỗi khi sửa Chức Vụ.');
                    }
                })
        },
        xoaChucVu() {
            axios.delete('http://127.0.0.1:8000/api/admin/chuc-vu/delete/' + this.delete_chuc_vu.id)
                .then(response => {
                    if (response.data.status) {
                        this.$toast.success(`<div style="text-align:left"><strong>✅ Thành công!</strong><p style="margin:4px 0 0 0">${response.data.message}</p></div>`);
                        this.loadChucVu();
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
                        this.$toast.error('Đã xảy ra lỗi khi xóa Chức Vụ.');
                    }
                })
        }
    }
}
</script>
<style></style>