<template>
    <div>
        <div class="row">
            <div class="col-12">
                <div class="row">
                    <div class="col-7">
                        <div class="card-body">
                            <div class="card" style="width: 100%; height: auto;">
                                <div class="card-header bg-light">
                                    <i class="fa-solid fa-coins"></i> Doanh thu của công ty trong năm
                                </div>
                                <div class="card-body">
                                    <Line id="line-chart-id" :options="lineChartOptions" :data="lineChartData" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-5">
                        <div class="card" style="width: 100%; height: 440px;">
                            <div class="card-header bg-light">
                                <i class="fa-solid fa-chart-pie"></i> Tệp khách hàng quốc tế
                            </div>
                            <div class="card-body d-flex justify-content-center">
                                <Doughnut style="height: 260px; width: 260px;" id="doughnut-chart-id"
                                    :options="doughnutChartOptions" :data="doughnutChartData" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-7">
                <div class="card" style="width: 100%;">
                    <div class="card-header bg-primary d-flex align-items-center">
                        <div class="flex-fill">
                            <h5 class="text-white mb-0">THỐNG KÊ DỰ ÁN</h5>
                        </div>
                        <div class="me-1">
                            <select class="form-select" aria-label="Default select example">
                                <option selected>Tháng này</option>
                                <option value="1">Tháng 1</option>
                                <option value="2">Tháng 2</option>
                                <option value="3">Tháng 3</option>
                                <option value="4">Tháng 4</option>
                                <option value="5">Tháng 5</option>
                                <option value="6">Tháng 6</option>
                                <option value="7">Tháng 7</option>
                                <option value="8">Tháng 8</option>
                                <option value="9">Tháng 9</option>
                                <option value="10">Tháng 10</option>
                                <option value="11">Tháng 11</option>
                                <option value="12">Tháng 12</option>
                            </select>
                        </div>
                        <div class="ms-2">
                            <button type="button" class="btn btn-warning"><i class="fa-solid fa-arrows-rotate"></i>
                            </button>
                        </div>
                        <div class="d-flex justify-content-center">
                            <button type="button" class="ms-2 btn btn-secondary"><i
                                    class="ms-1 fa-solid fa-gear"></i></button>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive" style="max-height: 400px; overflow-y: auto;">
                            <table class="table table-bordered table-hover table-striped mb-0">
                                <thead class="table-primary sticky-top">
                                    <tr class="text-center">
                                        <th>STT</th>
                                        <th>Tên dự án</th>
                                        <th>Ngày bắt đầu</th>
                                        <th>Ngày kết thúc</th>
                                        <th>Chi phí</th>
                                        <th>Trang thái</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody class="align-middle text-center text-capitalize text-nowrap">
                                    <tr class="text-center">
                                        <td>1</td>
                                        <td>Xây dựng nhà máy</td>
                                        <td>12/4/2023</td>
                                        <td>12/5/2023</td>
                                        <td>1,000,000,000</td>
                                        <td class="text-success"><b>Hoàn thành</b></td>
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
                                        <td>1</td>
                                        <td>Xây dựng nhà máy</td>
                                        <td>12/4/2023</td>
                                        <td>12/5/2023</td>
                                        <td>1,000,000,000</td>
                                        <td class="text-success"><b>Hoàn thành</b></td>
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
                                        <td>1</td>
                                        <td>Xây dựng nhà máy</td>
                                        <td>12/4/2023</td>
                                        <td>12/5/2023</td>
                                        <td>1,000,000,000</td>
                                        <td class="text-success"><b>Hoàn thành</b></td>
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
                                        <td>1</td>
                                        <td>Xây dựng nhà máy</td>
                                        <td>12/4/2023</td>
                                        <td>12/5/2023</td>
                                        <td>1,000,000,000</td>
                                        <td class="text-success"><b>Hoàn thành</b></td>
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
                                        <td>1</td>
                                        <td>Xây dựng nhà máy</td>
                                        <td>12/4/2023</td>
                                        <td>12/5/2023</td>
                                        <td>1,000,000,000</td>
                                        <td class="text-success"><b>Hoàn thành</b></td>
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
                                        <td>1</td>
                                        <td>Xây dựng nhà máy</td>
                                        <td>12/4/2023</td>
                                        <td>12/5/2023</td>
                                        <td>1,000,000,000</td>
                                        <td class="text-success"><b>Hoàn thành</b></td>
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
            <div class="col-lg-5">
                <div class="card" style="width: 100%;">
                    <div class="card-header bg-primary d-flex align-items-center">
                        <div class="flex-fill">
                            <h5 class="text-white mb-0">ĐỘI NGŨ DỰ ÁN</h5>
                        </div>
                        <div class="ms-2">
                            <button type="button" class="btn btn-warning"><i class="fa-solid fa-arrows-rotate"></i>
                            </button>
                        </div>
                        <div class="d-flex justify-content-center">
                            <button type="button" class="ms-2 btn btn-secondary"><i
                                    class="ms-1 fa-solid fa-gear"></i></button>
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
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { Line, Doughnut } from 'vue-chartjs'
import {
    Chart as ChartJS, Title, Tooltip, Legend,
    BarElement, CategoryScale, LinearScale,
    PointElement, LineElement, ArcElement
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, PointElement, LineElement, ArcElement)

export default {
    components: { Line, Doughnut },

    data() {
        return {
            // ========== Dữ liệu Line Chart ==========
            lineChartData: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Doanh thu',
                        data: [100000000, 40000000, 50000000, 300000000, 50000000, 200000000, 150000000, 250000000, 350000000, 350000000, 550000000, 580000000],
                        backgroundColor: '#15EBEB',
                        borderColor: '#15EBEB',
                        borderWidth: 2,
                        tension: 0.3,
                    }
                ]
            },
            lineChartOptions: {
                responsive: true,
                plugins: {
                    legend: { position: 'top' }
                }
            },

            // ========== Dữ liệu Doughnut Chart ==========
            doughnutChartData: {
                labels: ['Việt Nam', 'Mỹ', 'Nhật Bản', 'Hàn Quốc', 'Khác'],
                datasets: [
                    {
                        label: 'Khách hàng',
                        data: [40, 25, 15, 10, 10],
                        backgroundColor: [
                            '#FF6384',
                            '#36A2EB',
                            '#FFCE56',
                            '#4BC0C0',
                            '#9966FF'
                        ],
                        borderWidth: 1
                    }
                ]
            },
            doughnutChartOptions: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        }
    }
}
</script>

<style></style>