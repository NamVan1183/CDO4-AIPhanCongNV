<template>
  <div>
    <div class="row">
      <div class="col-lg-3">
        <div class="card" style="width: 100%;height: 140px; border-top: 5px solid #258ED9;">
          <div class="card-body text-center">
            <div class="mt-1">
              <i class="text-primary fa-solid fa-database fa-2x"></i>
            </div>
            <div>
              <h4 class="text-primary mt-1">15</h4>
              <div>
                <span class="text-center text-secondary">Tổng số dự án</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-3">
        <div class="card" style="width: 100%;height: 140px; border-top: 5px solid #28C93C;">
          <div class="card-body text-center">
            <div class="mt-1">
              <i class="text-success fa-solid fa-briefcase fa-2x"></i>
            </div>
            <div>
              <h4 class="text-success mt-1">70%</h4>
              <div>
                <span class="text-center text-secondary">Hiệu suất làm việc</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-3">
        <div class="card" style="width: 100%;height: 140px; border-top: 5px solid #0CDEE8;">
          <div class="card-body text-center">
            <div class="mt-1">
              <i class="text-info fa-solid fa-people-line fa-2x"></i>
            </div>
            <div>
              <h4 class="text-info mt-1">8</h4>
              <div>
                <span class="text-center text-secondary">Số lượng nhân viên</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-3">
        <div class="card" style="width: 100%;height: 140px; border-top: 5px solid #FFCA00;">
          <div class="card-body text-center">
            <div class="mt-1">
              <i class="text-warning fa-solid fa-list fa-2x"></i>
            </div>
            <div>
              <h4 class="text-warning mt-1">10</h4>
              <div>
                <span class="text-center text-secondary">Số lượng nhiệm vụ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row mt-3">
      <div class="col-lg-7">
        <div class="card" style="width: 100%;">
          <div class="card-header bg-light">
            <i class="fa-solid fa-chart-column"></i> Bar Chart
          </div>
          <div class="card-body">
            <!-- Bar Chart -->
            <Bar id="my-chart-id" :options="chartOptions" :data="chartData" />
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card" style="width: 100%; height: 250px;">
          <div class="card-header bg-light">
            <i class="fa-regular fa-bell"></i> Danh sách dự án đã hoàn thành
          </div>
          <div class="card-body p-0" style="overflow-y: auto;">
            <ul class="list-group list-group-flush">
              <li class="list-group-item">
                <i class="fa-solid fa-angle-right text-success me-2"></i>
                Dự án: <span class="text-primary">Javasctrip</span> đã <span class="text-success fw-bold">Hoàn
                  thành</span>
              </li>

              <li class="list-group-item">
                <i class="fa-solid fa-angle-right text-success me-2"></i>
                Dự án: <span class="text-primary">Vui.js</span> đã <span class="text-success fw-bold">Hoàn thành</span>
              </li>

              <li class="list-group-item">
                <i class="fa-solid fa-angle-right text-success me-2"></i>
                Dự án: <span class="text-primary">Website</span> đã <span class="text-success fw-bold">Hoàn thành</span>
              </li>

              <li class="list-group-item">
                <i class="fa-solid fa-angle-right text-success me-2"></i>
                Dự án: <span class="text-primary">A</span> đã <span class="text-success fw-bold">Hoàn thành</span>
              </li>

              <li class="list-group-item">
                <i class="fa-solid fa-angle-right text-success me-2"></i>
                Dự án: <span class="text-primary">B</span> đã <span class="text-success fw-bold">Hoàn thành</span>
              </li>

              <li class="list-group-item">
                <i class="fa-solid fa-angle-right text-success me-2"></i>
                Dự án: <span class="text-primary">C</span> đã <span class="text-success fw-bold">Hoàn thành</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="card mt-4" style="width: 100%;">
          <div class="card-header bg-light">
            <i class="fa-solid fa-bars-progress"></i> Tiến độ công việc
          </div>
          <div class="card-body">

            <div class="mb-3">
              <div class="d-flex justify-content-between mb-1">
                <span class="text-secondary text-sm">Thiết kế giao diện (UI/UX)</span>
                <span class="text-primary fw-bold">85%</span>
              </div>
              <div class="progress" style="height: 8px;">
                <div class="progress-bar bg-primary" role="progressbar" style="width: 85%"></div>
              </div>
            </div>

            <div class="mb-3">
              <div class="d-flex justify-content-between mb-1">
                <span class="text-secondary text-sm">Lập trình API Backend</span>
                <span class="text-warning fw-bold">45%</span>
              </div>
              <div class="progress" style="height: 8px;">
                <div class="progress-bar bg-warning" role="progressbar" style="width: 45%"></div>
              </div>
            </div>

            <div class="mb-3">
              <div class="d-flex justify-content-between mb-1">
                <span class="text-secondary text-sm">Viết tài liệu hướng dẫn</span>
                <span class="text-info fw-bold">60%</span>
              </div>
              <div class="progress" style="height: 8px;">
                <div class="progress-bar bg-info" role="progressbar" style="width: 60%"></div>
              </div>
            </div>

            <div class="mb-0">
              <div class="d-flex justify-content-between mb-1">
                <span class="text-secondary text-sm">Kiểm thử hệ thống (Testing)</span>
                <span class="text-danger fw-bold">15%</span>
              </div>
              <div class="progress" style="height: 8px;">
                <div class="progress-bar bg-danger" role="progressbar" style="width: 15%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
export default {
  components: { Bar },
  data() {
    return {
      chartData: {
        labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        datasets: [
          {
            data: [38, 20, 12, 28, 10, 31],
            backgroundColor: ['#15EBEB', '#D5F075', '#FFCE56', '#5DF06E', '#FC3178', '#5622F2'],
          }
        ]
      },
      chartOptions: {
        responsive: true
      }
    }
  },
}
</script>

<style></style>