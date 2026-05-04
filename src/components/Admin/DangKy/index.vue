<template>
    <div class="login-page">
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

        <div class="right-panel">
            <div class="form-card">
                <div class="form-header">
                    <p class="form-eyebrow">Tạo tài khoản mới 🚀</p>
                    <h2 class="form-title">Đăng ký</h2>
                    <p class="form-desc">Điền đầy đủ thông tin để bắt đầu trải nghiệm</p>
                </div>

                <form @submit.prevent="handleRegister" class="login-form">

                    <!-- Chức vụ -->
                    <div class="field-group">
                        <label>Chức vụ</label>
                        <div class="radio-group">
                            <label class="radio-item">
                                <input type="radio" name="radioDefault" id="radioDefault1" v-model="form.role" value="manager" />
                                <span>Quản lý</span>
                            </label>
                            <label class="radio-item">
                                <input type="radio" name="radioDefault" id="radioDefault2" v-model="form.role" value="staff" checked />
                                <span>Nhân viên</span>
                            </label>
                        </div>
                    </div>

                    <!-- Họ & Tên -->
                    <div class="row-2">
                        <div class="field-group" :class="{ focused: focus.firstName, error: errors.firstName }">
                            <label>Họ</label>
                            <div class="input-wrap">
                                <i class="fa-regular fa-user input-icon"></i>
                                <input v-model="form.firstName" type="text" placeholder="Nguyễn"
                                    @focus="focus.firstName = true" @blur="focus.firstName = false" />
                            </div>
                            <span class="err-msg" v-if="errors.firstName">{{ errors.firstName }}</span>
                        </div>
                        <div class="field-group" :class="{ focused: focus.lastName, error: errors.lastName }">
                            <label>Tên</label>
                            <div class="input-wrap">
                                <i class="fa-regular fa-user input-icon"></i>
                                <input v-model="form.lastName" type="text" placeholder="Văn An"
                                    @focus="focus.lastName = true" @blur="focus.lastName = false" />
                            </div>
                            <span class="err-msg" v-if="errors.lastName">{{ errors.lastName }}</span>
                        </div>
                    </div>

                    <!-- Email -->
                    <div class="field-group" :class="{ focused: focus.email, error: errors.email }">
                        <label>Email</label>
                        <div class="input-wrap">
                            <i class="fa-regular fa-envelope input-icon"></i>
                            <input v-model="form.email" type="email" placeholder="example@company.com"
                                @focus="focus.email = true" @blur="focus.email = false" autocomplete="email" />
                        </div>
                        <span class="err-msg" v-if="errors.email">{{ errors.email }}</span>
                    </div>

                    <!-- SĐT -->
                    <div class="field-group" :class="{ focused: focus.phone, error: errors.phone }">
                        <label>Số điện thoại</label>
                        <div class="input-wrap">
                            <i class="fa-solid fa-phone input-icon"></i>
                            <input v-model="form.phone" type="tel" placeholder="0901 234 567"
                                @focus="focus.phone = true" @blur="focus.phone = false" />
                        </div>
                        <span class="err-msg" v-if="errors.phone">{{ errors.phone }}</span>
                    </div>

                    <!-- Mật khẩu -->
                    <div class="field-group" :class="{ focused: focus.password, error: errors.password }">
                        <label>Mật khẩu</label>
                        <div class="input-wrap">
                            <i class="fa-solid fa-lock input-icon"></i>
                            <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="••••••••"
                                @focus="focus.password = true" @blur="focus.password = false"
                                autocomplete="new-password" />
                            <button type="button" class="toggle-pass" @click="showPass = !showPass" tabindex="-1">
                                <i :class="showPass ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'"></i>
                            </button>
                        </div>
                        <div class="strength-bar" v-if="form.password">
                            <span v-for="i in 4" :key="i" :class="strengthClass(i)"></span>
                        </div>
                        <div class="strength-label" v-if="form.password">{{ strengthLabel }}</div>
                        <span class="err-msg" v-if="errors.password">{{ errors.password }}</span>
                    </div>

                    <!-- Xác nhận mật khẩu -->
                    <div class="field-group" :class="{ focused: focus.confirmPassword, error: errors.confirmPassword }">
                        <label>Xác nhận mật khẩu</label>
                        <div class="input-wrap">
                            <i class="fa-solid fa-lock input-icon"></i>
                            <input v-model="form.confirmPassword" :type="showConfirm ? 'text' : 'password'"
                                placeholder="••••••••" @focus="focus.confirmPassword = true"
                                @blur="focus.confirmPassword = false" autocomplete="new-password" />
                            <button type="button" class="toggle-pass" @click="showConfirm = !showConfirm" tabindex="-1">
                                <i :class="showConfirm ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'"></i>
                            </button>
                        </div>
                        <span class="err-msg" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</span>
                    </div>

                    <!-- Submit -->
                    <button type="submit" class="btn-login" :class="{ loading: isLoading }">
                        <span v-if="!isLoading">
                            Tạo tài khoản &nbsp;<i class="fa-solid fa-arrow-right"></i>
                        </span>
                        <span v-else class="spinner-wrap">
                            <i class="fa-solid fa-circle-notch fa-spin"></i> Đang xử lý...
                        </span>
                    </button>

                    <div class="alert-error" v-if="registerError">
                        <i class="fa-solid fa-triangle-exclamation me-2"></i>{{ registerError }}
                    </div>
                </form>

                <p class="mt-2">
                    Bạn đã có tài khoản? <a href="/admin/dang-nhap">Đăng nhập ngay</a>
                </p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'DangKy',

    data() {
        return {
            form: {
                role: 'staff',
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
                agree: false,
            },
            focus: {
                firstName: false, lastName: false, email: false,
                phone: false, password: false, confirmPassword: false,
            },
            errors: {},
            showPass: false,
            showConfirm: false,
            isLoading: false,
            registerError: '',
        }
    },

    computed: {
        passwordStrength() {
            const val = this.form.password
            if (!val) return 0
            let score = 0
            if (val.length >= 6) score++
            if (val.length >= 10) score++
            if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++
            if (/[^A-Za-z0-9]/.test(val)) score++
            return score
        },
        strengthLabel() {
            const labels = ['Yếu — thêm ký tự và số', 'Trung bình — thêm chữ hoa', 'Khá — thêm ký tự đặc biệt', 'Mạnh 💪']
            return labels[this.passwordStrength - 1] || ''
        },
    },

    methods: {
        strengthClass(index) {
            if (index > this.passwordStrength) return ''
            if (this.passwordStrength <= 1) return 'w'
            if (this.passwordStrength <= 2) return 'w'
            if (this.passwordStrength === 3) return 'm'
            return 's'
        },

        validate() {
            const e = {}
            if (!this.form.firstName.trim()) e.firstName = 'Vui lòng nhập họ.'
            if (!this.form.lastName.trim()) e.lastName = 'Vui lòng nhập tên.'
            if (!this.form.email.trim()) e.email = 'Vui lòng nhập email.'
            else if (!/\S+@\S+\.\S+/.test(this.form.email)) e.email = 'Email không hợp lệ.'
            if (!this.form.phone.trim()) e.phone = 'Vui lòng nhập số điện thoại.'
            if (!this.form.password) e.password = 'Vui lòng nhập mật khẩu.'
            else if (this.form.password.length < 6) e.password = 'Mật khẩu phải có ít nhất 6 ký tự.'
            if (!this.form.confirmPassword) e.confirmPassword = 'Vui lòng xác nhận mật khẩu.'
            else if (this.form.password !== this.form.confirmPassword) e.confirmPassword = 'Mật khẩu xác nhận không khớp.'
            this.errors = e
            return Object.keys(e).length === 0
        },

        async handleRegister() {
            this.registerError = ''
            if (!this.validate()) return
            this.isLoading = true
            await new Promise(r => setTimeout(r, 1500))
            this.isLoading = false
            console.log('Register data:', this.form)
        }
    }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

.login-page {
    display: flex;
    min-height: 100vh;
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f2f5;
}

.left-panel {
    width: 42%;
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
    max-width: 360px;
}

.logo-wrap {
    width: 56px;
    height: 56px;
    background: rgba(255, 255, 255, .15);
    border: 1.5px solid rgba(255, 255, 255, .3);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    margin-bottom: 1.5rem;
}

.brand-title {
    font-size: 42px;
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 1rem;
    line-height: 1;
}

.brand-title span { color: #7dd3fc; }

.brand-sub {
    font-size: 15px;
    line-height: 1.7;
    color: rgba(255, 255, 255, .75);
    margin-bottom: 2rem;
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
    color: rgba(255, 255, 255, .88);
}

.feat-icon {
    width: 34px;
    height: 34px;
    background: rgba(255, 255, 255, .15);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
}

.decor-circles {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
}

.circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, .06);
    border: 1px solid rgba(255, 255, 255, .08);
}

.c1 { width: 320px; height: 320px; bottom: -100px; right: -100px; }
.c2 { width: 200px; height: 200px; top: -60px; right: 20px; }
.c3 { width: 120px; height: 120px; bottom: 80px; left: -40px; }

.right-panel {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
}

.form-card {
    width: 100%;
    max-width: 480px;
    background: #fff;
    border-radius: 24px;
    padding: 2rem 2.5rem;
    box-shadow: 0 4px 40px rgba(0, 0, 0, .08);
}

.form-eyebrow {
    font-size: 13px;
    font-weight: 600;
    color: #2563eb;
    margin-bottom: 4px;
}

.form-title {
    font-size: 26px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -.5px;
    margin-bottom: 4px;
}

.form-desc {
    font-size: 13px;
    color: #94a3b8;
    margin-bottom: 1.4rem;
}

.row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.field-group {
    margin-bottom: 1rem;
}

.field-group label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 6px;
}

/* ===== Radio group ===== */
.radio-group {
    display: flex;
    gap: 20px;
    align-items: center;
    margin-top: 2px;
}

.radio-item {
    display: flex !important;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 13px !important;
    font-weight: 500 !important;
    color: #374151 !important;
    margin-bottom: 0 !important;
}

.radio-item input[type="radio"] {
    width: 15px;
    height: 15px;
    accent-color: #2563eb;
    cursor: pointer;
    margin: 0;
}

/* ===== Input ===== */
.input-wrap {
    position: relative;
    display: flex;
    align-items: center;
}

.input-icon {
    position: absolute;
    left: 13px;
    color: #94a3b8;
    font-size: 13px;
    pointer-events: none;
    transition: color .2s;
}

.input-wrap input {
    width: 100%;
    height: 44px;
    border: 1.5px solid #e2e8f0;
    border-radius: 12px;
    padding: 0 40px 0 38px;
    font-size: 13px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    color: #0f172a;
    background: #f8fafc;
    outline: none;
    transition: all .2s;
}

.input-wrap input::placeholder { color: #cbd5e1; }

.input-wrap input:focus {
    border-color: #2563eb;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, .1);
}

.field-group.focused .input-icon { color: #2563eb; }

.field-group.error .input-wrap input {
    border-color: #ef4444;
    background: #fff5f5;
}

.err-msg {
    display: block;
    font-size: 11px;
    color: #ef4444;
    margin-top: 4px;
    padding-left: 2px;
}

.toggle-pass {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    font-size: 13px;
    padding: 0;
}

.toggle-pass:hover { color: #2563eb; }

.strength-bar {
    display: flex;
    gap: 4px;
    margin-top: 6px;
}

.strength-bar span {
    flex: 1;
    height: 3px;
    border-radius: 99px;
    background: #e2e8f0;
    transition: background .3s;
}

.strength-bar span.w { background: #ef4444; }
.strength-bar span.m { background: #f59e0b; }
.strength-bar span.s { background: #22c55e; }

.strength-label {
    font-size: 11px;
    color: #64748b;
    margin-top: 3px;
}

.btn-login {
    width: 100%;
    height: 48px;
    background: linear-gradient(135deg, #1a1f5e, #2563eb);
    color: #fff;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: all .25s;
    display: flex;
    align-items: center;
    justify-content: center;
    letter-spacing: .2px;
    box-shadow: 0 4px 16px rgba(37, 99, 235, .35);
    margin-top: 6px;
}

.btn-login:hover:not(.loading) {
    transform: translateY(-1px);
    box-shadow: 0 6px 22px rgba(37, 99, 235, .45);
}

.btn-login.loading {
    opacity: .8;
    cursor: not-allowed;
}

.alert-error {
    margin-top: 1rem;
    padding: 12px 14px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 10px;
    font-size: 13px;
    color: #dc2626;
}

@media (max-width: 768px) {
    .login-page { flex-direction: column; }
    .left-panel { width: 100%; padding: 2rem; min-height: 180px; }
    .brand-sub, .feature-list { display: none; }
    .row-2 { grid-template-columns: 1fr; }
}
</style>