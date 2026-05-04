import { createRouter, createWebHistory } from "vue-router"; // cài vue-router: npm install vue-router@next --save

const routes = [
    {
        path: '/',
        redirect: '/admin/dang-nhap',
    },
    {
        path: '/trang-chu',
        component: () => import('../components/Home/index.vue'),
    },

    {
        path: '/admin/du-an',
        component: () => import('../components/Admin/DuAn/index.vue'),
    },
    {
        path: '/admin/AI-chinh-thuc',
        component: () => import('../components/Admin/AIChinhThuc/index.vue'),
    },
    {
        path: '/admin/thanh-vien',
        component: () => import('../components/Admin/ThanhVien/index.vue'),
    },
    {
        path: '/admin/nhiem-vu',
        component: () => import('../components/Admin/NhiemVu/index.vue'),
    },
    
    {
        path: '/admin/AI-phan-cong',
        component: () => import('../components/Admin/AIphanCong/index.vue'),
    },
    {
        path: '/admin/Bao-cao',
        component: () => import('../components/Admin/BaoCao/index.vue'),
    },
    {
        path: '/admin/dang-nhap',
        component: () => import('../components/Admin/DangNhap/index.vue'),
        meta: { 
            layout: 'blank' 
        }
    },
    {
        path: '/admin/dang-xuat',
        component: () => import('../components/Admin/DangNhap/index.vue'),
        meta: { 
            layout: 'blank' 
        }
    },
    {
        path: '/admin/dang-ky',
        component: () => import('../components/Admin/DangKy/index.vue'),
        meta: { 
            layout: 'blank' 
        }
    },
    
]

const router = createRouter({
    history: createWebHistory(),
    routes: routes
})

export default router