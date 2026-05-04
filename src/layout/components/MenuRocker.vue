<template>
    <div class="nav-container primary-menu">
        <div class="mobile-topbar-header">
            <div>
                <img src="assets/images/logo-icon.png" class="logo-icon" alt="logo icon">
            </div>
            <div>
                <h4 class="logo-text">Rukada</h4>
            </div>
            <div class="toggle-icon ms-auto"><i class='bx bx-arrow-to-left'></i>
            </div>
        </div>
        <nav class="navbar navbar-expand-xl w-100">
            <ul class="navbar-nav justify-content-start flex-grow-1 gap-1">
                <router-link to="/trang-chu">
                    <li class="nav-item text-center" style="width: 140px;">
                        <a href="trang-chu" class="nav-link d-flex justify-content-center align-items-center gap-1">
                            <div class="parent-icon d-flex"><i class='bx bx-home-circle'></i></div>
                            <div class="menu-title">Trang chủ</div>
                        </a>
                    </li>
                </router-link>
                <router-link to="/admin/du-an">
                    <li class="nav-item text-center" style="width: 140px;">
                        <a href="/admin/du-an" class="nav-link d-flex justify-content-center align-items-center gap-1">
                            <div class="parent-icon d-flex"><i class="fa-regular fa-folder-closed"></i></div>
                            <div class="menu-title">Dự án</div>
                        </a>
                    </li>
                </router-link>
                <router-link to="/admin/nhiem-vu">
                    <li class="nav-item text-center" style="width: 140px;">
                        <a href="/admin/nhiem-vu"
                            class="nav-link d-flex justify-content-center align-items-center gap-1">
                            <div class="parent-icon d-flex"><i class="fa-regular fa-clipboard"></i></div>
                            <div class="menu-title">Nhiệm vụ</div>
                        </a>
                    </li>
                </router-link>
                <router-link to="/admin/thanh-vien">
                    <li class="nav-item text-center">
                        <a href="/admin/thanh-vien"
                            class="nav-link d-flex justify-content-center align-items-center gap-1">
                            <div class="parent-icon d-flex"><i class="fa-regular fa-user"></i></div>
                            <div class="menu-title">Thành viên</div>
                        </a>
                    </li>
                </router-link>
                <router-link to="/admin/Bao-cao">
                    <li class="nav-item text-center">
                        <a href="/admin/Bao-cao"
                            class="nav-link d-flex justify-content-center align-items-center gap-1">
                            <div class="parent-icon d-flex"><i class="fa-regular fa-file-alt"></i></div>
                            <div class="menu-title">Báo cáo</div>
                        </a>
                    </li>
                </router-link>
                <li class="nav-item dropdown">
                    <a href="javascript:;" class="nav-link dropdown-toggle dropdown-toggle-nocaret"
                        data-bs-toggle="dropdown">
                        <div class="parent-icon"><i class="fa-brands fa-airbnb"></i></div>
                        <div class="menu-title">AI phân công</div>
                    </a>
                    <ul class="dropdown-menu">
                        <router-link to="/admin/AI-phan-cong">
                            <li>
                                <a class="dropdown-item" href="index.html"><i class="bx bx-right-arrow-alt"></i>Bảng đề
                                    xuất</a>
                            </li>
                        </router-link>
                        <router-link to="/admin/AI-chinh-thuc">
                            <li>
                                <a class="dropdown-item" href="index2.html"><i class="bx bx-right-arrow-alt"></i>Bảng
                                    chính thức</a>
                            </li>
                        </router-link>
                    </ul>
                </li>
            </ul>
        </nav>
    </div>
</template>
<script>
export default {

}
</script>
<style></style>