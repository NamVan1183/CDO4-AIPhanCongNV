<template>
    <div class="login-page">
        <!-- Left Panel: Branding -->
        <div class="left-panel">
            <div class="brand-content">
                <div class="logo-wrap">
                    <i class="fa-solid fa-layer-group"></i>
                </div>
                <h1 class="brand-title">Nova<span>PM</span></h1>
                <p class="brand-sub">Hệ thống quản lý dự án thông minh — nơi mọi nhiệm vụ được theo dõi, mọi mục tiêu
                    được hoàn thành.</p>

                <div class="feature-list">
                    <div class="feature-item">
                        <span class="feat-icon"><i class="fa-solid fa-chart-line"></i></span>
                        <span>Theo dõi tiến độ dự án theo thời gian thực</span>
                    </div>
                    <div class="feature-item">
                        <span class="feat-icon"><i class="fa-solid fa-users"></i></span>
                        <span>Phân công nhiệm vụ thông minh với AI</span>
                    </div>
                    <div class="feature-item">
                        <span class="feat-icon"><i class="fa-solid fa-file-lines"></i></span>
                        <span>Báo cáo tự động chuyên nghiệp</span>
                    </div>
                </div>

                <div class="decor-circles">
                    <div class="circle c1"></div>
                    <div class="circle c2"></div>
                    <div class="circle c3"></div>
                </div>
            </div>
        </div>

        <!-- Right Panel: Login Form -->
        <div class="right-panel">
            <div class="form-card">
                <!-- Header -->
                <div class="form-header">
                    <p class="form-eyebrow">Chào mừng trở lại 👋</p>
                    <h2 class="form-title">Đăng nhập</h2>
                    <p class="form-desc">Nhập thông tin tài khoản của bạn để tiếp tục</p>
                </div>

                <!-- Form -->
                <form @submit.prevent="handleLogin" class="login-form">
                    <!-- Email -->
                    <div class="field-group" :class="{ focused: focus.email, error: errors.email }">
                        <label>Email hoặc số điện thoại</label>
                        <div class="input-wrap">
                            <i class="fa-regular fa-envelope input-icon"></i>
                            <input v-model="form.email" type="text" placeholder="example@company.com"
                                @focus="focus.email = true" @blur="focus.email = false" autocomplete="username" />
                        </div>
                        <span class="err-msg" v-if="errors.email">{{ errors.email }}</span>
                    </div>

                    <!-- Password -->
                    <div class="field-group" :class="{ focused: focus.password, error: errors.password }">
                        <label>Mật khẩu</label>
                        <div class="input-wrap">
                            <i class="fa-solid fa-lock input-icon"></i>
                            <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="••••••••"
                                @focus="focus.password = true" @blur="focus.password = false"
                                autocomplete="current-password" />
                            <button type="button" class="toggle-pass" @click="showPass = !showPass" tabindex="-1">
                                <i :class="showPass ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'"></i>
                            </button>
                        </div>
                        <span class="err-msg" v-if="errors.password">{{ errors.password }}</span>
                    </div>
                    <router-link to="/admin/dang-ky">
                        <p class="mb-2"><a href="#" class="link-underline-light">Đăng ký tài khoản</a></p>
                    </router-link>
                    <!-- Options -->
                    <!-- <div class="form-options">
                        <label class="remember-me">
                            <input type="checkbox" v-model="form.remember" />
                            <span class="checkmark"></span>
                            Ghi nhớ đăng nhập
                        </label>
                        <a href="#" class="forgot-link">Quên mật khẩu?</a>
                    </div> -->

                    <!-- Submit -->
                     <router-link to="/trang-chu">
                        <button type="submit" class="btn-login" :class="{ loading: isLoading }">
                        <span v-if="!isLoading">
                            Đăng nhập <i class="fa-solid fa-arrow-right ms-2"></i>
                        </span>
                        <span v-else class="spinner-wrap">
                            <i class="fa-solid fa-circle-notch fa-spin"></i> Đang xử lý...
                        </span>
                    </button>
                     </router-link>
                    
                    <!-- Error toàn form -->
                    <div class="alert-error" v-if="loginError">
                        <i class="fa-solid fa-triangle-exclamation me-2"></i>{{ loginError }}
                    </div>
                </form>

                <!-- <p class="form-footer">
                    © 2025 Nova Solutions JSC. All rights reserved.
                </p> -->
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'DangNhap',

    data() {
        return {
            form: {
                email: '',
                password: '',
                remember: false,
            },
            focus: { email: false, password: false },
            errors: { email: '', password: '' },
            showPass: false,
            isLoading: false,
            loginError: '',
        }
    },

    methods: {
        validate() {
            let valid = true
            this.errors = { email: '', password: '' }

            if (!this.form.email.trim()) {
                this.errors.email = 'Vui lòng nhập email hoặc số điện thoại.'
                valid = false
            }
            if (!this.form.password) {
                this.errors.password = 'Vui lòng nhập mật khẩu.'
                valid = false
            } else if (this.form.password.length < 6) {
                this.errors.password = 'Mật khẩu phải có ít nhất 6 ký tự.'
                valid = false
            }
            return valid
        },

        async handleLogin() {
            this.loginError = ''
            if (!this.validate()) return

            this.isLoading = true
            // Giả lập call API
            await new Promise(r => setTimeout(r, 1500))
            this.isLoading = false

            // TODO: Thay bằng logic xác thực thực tế
            // Ví dụ: this.$router.push('/admin/du-an')
            this.loginError = 'Email hoặc mật khẩu không chính xác. Vui lòng thử lại.'
        }
    }
}
</script>

<style scoped>
/* ===== FONT ===== */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* ===== LAYOUT ===== */
.login-page {
    display: flex;
    min-height: 100vh;
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f2f5;
}

/* ===== LEFT PANEL ===== */
.left-panel {
    width: 45%;
    background: linear-gradient(135deg, #1a1f5e 0%, #2563eb 55%, #06b6d4 100%);
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem;
}

.brand-content {
    position: relative;
    z-index: 2;
    color: #fff;
    max-width: 380px;
}

.logo-wrap {
    width: 56px;
    height: 56px;
    background: rgba(255, 255, 255, 0.15);
    border: 1.5px solid rgba(255, 255, 255, 0.3);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    margin-bottom: 1.5rem;
    backdrop-filter: blur(10px);
}

.brand-title {
    font-size: 42px;
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 1rem;
    line-height: 1;
}

.brand-title span {
    color: #7dd3fc;
}

.brand-sub {
    font-size: 15px;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.75);
    margin-bottom: 2.5rem;
}

.feature-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.88);
}

.feat-icon {
    width: 34px;
    height: 34px;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
}

/* Decor circles */
.decor-circles {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
}

.circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.08);
}

.c1 {
    width: 320px;
    height: 320px;
    bottom: -100px;
    right: -100px;
}

.c2 {
    width: 200px;
    height: 200px;
    top: -60px;
    right: 20px;
}

.c3 {
    width: 120px;
    height: 120px;
    bottom: 80px;
    left: -40px;
}

/* ===== RIGHT PANEL ===== */
.right-panel {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
}

.form-card {
    width: 100%;
    max-width: 420px;
    background: #fff;
    border-radius: 24px;
    padding: 2.5rem 2.5rem 2rem;
    box-shadow: 0 4px 40px rgba(0, 0, 0, 0.08);
}

/* ===== FORM HEADER ===== */
.form-eyebrow {
    font-size: 13px;
    font-weight: 600;
    color: #2563eb;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
}

.form-title {
    font-size: 28px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.5px;
    margin-bottom: 6px;
}

.form-desc {
    font-size: 14px;
    color: #94a3b8;
    margin-bottom: 2rem;
}

/* ===== FIELD GROUP ===== */
.field-group {
    margin-bottom: 1.2rem;
}

.field-group label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 7px;
}

.input-wrap {
    position: relative;
    display: flex;
    align-items: center;
}

.input-icon {
    position: absolute;
    left: 14px;
    color: #94a3b8;
    font-size: 14px;
    pointer-events: none;
    transition: color 0.2s;
}

.input-wrap input {
    width: 100%;
    height: 46px;
    border: 1.5px solid #e2e8f0;
    border-radius: 12px;
    padding: 0 42px 0 40px;
    font-size: 14px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    color: #0f172a;
    background: #f8fafc;
    transition: all 0.2s;
    outline: none;
}

.input-wrap input::placeholder {
    color: #cbd5e1;
}

.field-group.focused .input-wrap input {
    border-color: #2563eb;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.field-group.focused .input-icon {
    color: #2563eb;
}

.field-group.error .input-wrap input {
    border-color: #ef4444;
    background: #fff5f5;
}

.err-msg {
    display: block;
    font-size: 12px;
    color: #ef4444;
    margin-top: 5px;
    padding-left: 2px;
}

.toggle-pass {
    position: absolute;
    right: 14px;
    background: none;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    font-size: 14px;
    padding: 0;
    transition: color 0.2s;
}

.toggle-pass:hover {
    color: #2563eb;
}

/* ===== OPTIONS ===== */
.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.remember-me {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #475569;
    cursor: pointer;
    user-select: none;
}

.remember-me input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #2563eb;
    cursor: pointer;
}

.forgot-link {
    font-size: 13px;
    font-weight: 600;
    color: #2563eb;
    text-decoration: none;
    transition: color 0.2s;
}

.forgot-link:hover {
    color: #1d4ed8;
    text-decoration: underline;
}

/* ===== BUTTON ===== */
.btn-login {
    width: 100%;
    height: 50px;
    background: linear-gradient(135deg, #1a1f5e, #2563eb);
    color: #fff;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: all 0.25s;
    display: flex;
    align-items: center;
    justify-content: center;
    letter-spacing: 0.2px;
    box-shadow: 0 4px 16px rgba(37, 99, 235, 0.35);
}

.btn-login:hover:not(.loading) {
    transform: translateY(-1px);
    box-shadow: 0 6px 22px rgba(37, 99, 235, 0.45);
}

.btn-login.loading {
    opacity: 0.8;
    cursor: not-allowed;
}

/* ===== ALERT ERROR ===== */
.alert-error {
    margin-top: 1rem;
    padding: 12px 14px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 10px;
    font-size: 13px;
    color: #dc2626;
}

/* ===== FOOTER ===== */
.form-footer {
    margin-top: 2rem;
    text-align: center;
    font-size: 12px;
    color: #cbd5e1;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
    .login-page {
        flex-direction: column;
    }

    .left-panel {
        width: 100%;
        padding: 2.5rem 2rem;
        min-height: 220px;
    }

    .brand-title {
        font-size: 32px;
    }

    .brand-sub,
    .feature-list {
        display: none;
    }

    .form-card {
        padding: 2rem 1.5rem;
    }
}
</style>