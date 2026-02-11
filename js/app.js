const BASE_URL = "http://127.0.0.1:8000/api/";
const publicApi = axios.create({ "baseURL": BASE_URL });
const privateApi = axios.create({ "baseURL": BASE_URL });

const statuses = [
    { value: 'belum', nama: 'Belum Dikerjakan', kode_warna: '#6B7280' },
    { value: 'proses', nama: 'Sedang Dikerjakan', kode_warna: '#3B82F6' },
    { value: 'selesai', nama: 'Selesai', kode_warna: '#10B981' }
];

privateApi.interceptors.request.use(
    (config) => {
        Loader.show();
        const token = JSON.parse(localStorage.getItem("session")).key;
        if (token) {
            config.headers.Authorization = `Token ${token}`;
        }
        return config;
    },
    (error) => {
        console.log(`${error}`);
        Loader.hide();
        return Promise.reject(error);
    }
);

privateApi.interceptors.response.use(
    (response) => {
        Loader.hide();
        return response;
    },
    (error) => {
        console.log(error);
        Loader.hide();
        return Promise.reject(error);
    },
);

publicApi.interceptors.request.use(
    (config) => {
        Loader.show();
        return config;
    },
    (error) => {
        console.log(`${error}`);
        Loader.hide();
        return Promise.reject(error);
    }
);

publicApi.interceptors.response.use(
    (response) => {
        Loader.hide();
        return response;
    },
    (error) => {
        console.log(error);
        Loader.hide();
        return Promise.reject(error);
    },
);

class AuthApi {
    static async login(email, password) {
        try {
            const response = await publicApi.post("auth/login/", {
                "email": email,
                "password": password,
            });

            if (response.status == 200 && response.data) {
                localStorage.setItem('session', JSON.stringify(response.data));
                return response.data.pengguna;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async logout() {
        try {
            const response = await privateApi.post("auth/logout/");

            if (response.status == 200) {
                localStorage.removeItem('session');
                App.renderLogin();
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async regist(email, password, nama) {
        try {
            const response = await publicApi.post("auth/regist/", {
                "email": email,
                "password1": password,
                "password2": password,
                "nama_lengkap": nama,
            });

            if (response.status == 201) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async updateProfile(email, password, nama_lengkap) {
        try {
            let data = {
                email,
                password,
                nama_lengkap,
            };
            let cleaned_data = Object.fromEntries(Object.entries(data).filter(([_, val]) => val != null && val != ""));
            const response = await privateApi.patch("auth/user/", cleaned_data);

            if (response.status == 200 && response.data) {
                let session_data = JSON.parse(localStorage.getItem('session'));
                session_data.pengguna = response.data;
                localStorage.setItem('session', JSON.stringify(session_data));
                return session_data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async delete() {
        try {
            const id_pengguna = JSON.parse(localStorage.getItem("session")).pengguna.id_pengguna;
            const response = await privateApi.delete(`pengguna/${id_pengguna}/`);

            if (response.status == 204) {
                localStorage.removeItem('session');
                App.renderLogin();
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async retrieve() {
        try {
            const response = await privateApi.get(`auth/user/`);

            if (response.status == 200 && response.data) {
                let session_data = JSON.parse(localStorage.getItem('session'));
                session_data.pengguna = response.data;
                localStorage.setItem('session', JSON.stringify(session_data));
                return session_data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
}


class TugasApi {
    static async list() {
        try {
            const response = await privateApi.get("tugas/");

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async retrieve(id) {
        try {
            const response = await privateApi.get(`tugas/${id}/`);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async create(data) {
        try {
            const response = await privateApi.post("tugas/", data);

            if (response.status == 201) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async update(data, id) {
        try {
            const response = await privateApi.patch(`tugas/${id}/`, data);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async delete(id) {
        try {
            const response = await privateApi.delete(`tugas/${id}/`);

            if (response.status == 204) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
}


class AcaraApi {
    static async list() {
        try {
            const response = await privateApi.get("acara/");

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async retrieve(id) {
        try {
            const response = await privateApi.get(`acara/${id}/`);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async create(data) {
        try {
            const response = await privateApi.post("acara/", data);

            if (response.status == 201) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async update(data, id) {
        try {
            const response = await privateApi.patch(`acara/${id}/`, data);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async delete(id) {
        try {
            const response = await privateApi.delete(`acara/${id}/`);

            if (response.status == 204) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

}


class CatatanApi {
    static async list() {
        try {
            const response = await privateApi.get("catatan/");

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async retrieve(id) {
        try {
            const response = await privateApi.get(`catatan/${id}/`);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async create(data) {
        try {
            const response = await privateApi.post("catatan/", data);

            if (response.status == 201) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }


    static async update(data, id) {
        try {
            const response = await privateApi.patch(`catatan/${id}/`, data);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async delete(id) {
        try {
            const response = await privateApi.delete(`catatan/${id}/`);

            if (response.status == 204) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

}

class KategoriApi {
    static async list() {
        try {
            const response = await privateApi.get("kategori/");

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async retrieve(id) {
        try {
            const response = await privateApi.get(`kategori/${id}/`);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async create(data) {
        try {
            const response = await privateApi.post("kategori/", data);

            if (response.status == 201) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }


    static async update(data, id) {
        try {
            const response = await privateApi.patch(`kategori/${id}/`, data);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async delete(id) {
        try {
            const response = await privateApi.delete(`kategori/${id}/`);

            if (response.status == 204) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

}


class PrioritasApi {
    static async list() {
        try {
            const response = await privateApi.get("prioritas/");

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async retrieve(id) {
        try {
            const response = await privateApi.get(`prioritas/${id}/`);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async create(data) {
        try {
            const response = await privateApi.post("prioritas/", data);

            if (response.status == 201) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }


    static async update(data, id) {
        try {
            const response = await privateApi.patch(`prioritas/${id}/`, data);

            if (response.status == 200 && response.data) {
                return response.data;
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

    static async delete(id) {
        try {
            const response = await privateApi.delete(`prioritas/${id}/`);

            if (response.status == 204) {
            } else {
                throw new Error("Unexpected response");
            }
        } catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }

}

const App = {
    currentUser: null,
    currentView: 'kanban',
    calendarStartDate: new Date(),
    doneLimit: 5,

    init: async () => {
        const session = localStorage.getItem("session");
        if (session) {
            App.currentUser = JSON.parse(session).pengguna;
            App.renderHome();
        } else {
            App.renderLogin();
        }
    },

    renderRegister: () => {
        document.getElementById('app').innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-100 p-4">
                <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
                    <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Buat Akun Baru</h2>
                    <form onsubmit="event.preventDefault(); App.handleRegister(this);">
                        <div class="space-y-4">
                            <div class="relative">
                                <input type="text" name="nama_lengkap" id="reg-name" placeholder=" " class="floating-input block w-full px-4 py-3 text-gray-900 bg-transparent border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent peer" required />
                                <label for="reg-name" class="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3">Nama Lengkap</label>
                            </div>
                            <div class="relative">
                                <input type="email" name="email" id="reg-email" placeholder=" " class="floating-input block w-full px-4 py-3 text-gray-900 bg-transparent border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent peer" required />
                                <label for="reg-email" class="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3">Email</label>
                            </div>
                            <div class="relative">
                                <input type="password" name="password" id="reg-pass" placeholder=" " class="floating-input block w-full px-4 py-3 text-gray-900 bg-transparent border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent peer" required />
                                <label for="reg-pass" class="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3">Password</label>
                            </div>
                            <button type="submit" class="w-full bg-secondary hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition">Daftar</button>
                        </div>
                    </form>
                    <div class="mt-6 text-center text-sm">
                        Sudah punya akun? <button onclick="App.renderLogin()" class="text-primary font-semibold hover:underline">Masuk</button>
                    </div>
                </div>
            </div>
        `;
    },

    handleRegister: async (form) => {
        try {
            await AuthApi.regist(
                form.email.value,
                form.password.value,
                form.nama_lengkap.value
            );
            alert("Pendaftaran berhasil! Silakan login.");
            App.renderLogin();
        } catch (e) { alert(e.message); }
    },

    renderLogin: () => {
        document.getElementById('app').innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-100 p-4">
                <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
                     <div class="flex justify-center mb-4 text-primary">
                        <i class="fas fa-graduation-cap text-5xl"></i>
                    </div>
                    <h2 class="text-3xl font-bold text-center text-primary mb-2">StudentSpace</h2>
                    <p class="text-center text-gray-500 mb-8">Masuk untuk mengelola agenda kamu.</p>
                    
                    <form onsubmit="event.preventDefault(); App.handleLogin(this);">
                        <div class="space-y-4">
                            <div class="relative">
                                <input type="email" name="email" id="login-email" placeholder=" " class="floating-input block w-full px-4 py-3 text-gray-900 bg-transparent border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent peer" required />
                                <label for="login-email" class="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3">Email</label>
                            </div>
                            <div class="relative">
                                <input type="password" name="password" id="login-pass" placeholder=" " class="floating-input block w-full px-4 py-3 text-gray-900 bg-transparent border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent peer" required />
                                <label for="login-pass" class="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3">Password</label>
                            </div>
                            <button type="submit" class="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition">Masuk</button>
                        </div>
                    </form>
                    <div class="mt-6 text-center text-sm">
                        Belum punya akun? <button onclick="App.renderRegister()" class="text-primary font-semibold hover:underline">Daftar sekarang</button>
                    </div>
                </div>

                <button onclick="App.renderAdmin()" class="fixed bottom-6 right-6 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-all focus:outline-none" title="Admin Panel">
                    <i class="fas fa-user-shield text-xl"></i>
                </button>
            </div>
        `;
    },

    handleLogin: async (form) => {
        try {
            const user = await AuthApi.login(form.email.value, form.password.value);
            App.currentUser = user;
            App.renderHome();
        } catch (e) { alert(e.message); }
    },

    renderAdmin: () => {
        const appContainer = document.getElementById('app');
        const loader = document.getElementById('loading-overlay');

        loader.classList.remove('hidden');

        appContainer.innerHTML = `
        <div class="flex flex-col h-screen w-full bg-white">
            <div class="bg-gray-900 text-white px-4 py-2 flex justify-between items-center shadow-md">
                <div class="flex items-center space-x-2">
                    <i class="fas fa-lock text-sm text-gray-400"></i>
                    <span class="text-xs font-mono uppercase tracking-widest text-gray-300">Halaman Administrator</span>
                </div>
                <button onclick="App.renderLogin()" class="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded-md transition-colors flex items-center">
                    <i class="fas fa-times mr-2"></i> Keluar Admin
                </button>
            </div>

            <div class="flex-1 relative overflow-hidden">
                <iframe 
                    id="admin-iframe"
                    src="http://localhost:8000/admin/" 
                    class="absolute inset-0 w-full h-full border-none">
                </iframe>
            </div>
        </div>
    `;

        const iframe = document.getElementById('admin-iframe');
        iframe.onload = () => {
            loader.classList.add('hidden');
        };
    },

    renderHome: async () => {
        let content = '';
        if (App.currentView === 'kanban') {
            content = await App.buildKanbanView();
        } else if (App.currentView === 'calendar') {
            content = await App.buildCalendarView();
        } else {
            content = await App.buildNotesView();
        }
        App.renderLayout(content);
    },

    renderLayout: (content) => {
        const app = document.getElementById('app');
        app.innerHTML = `
            <header class="bg-white shadow z-10 flex-none">
                <div class="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                    <div class="flex items-center gap-3">
                        <img src="assets/icon-192.png" alt="App Logo" class="w-10 h-10 rounded-md object-cover shadow-sm">
                        <div class="font-bold text-xl text-primary tracking-tight">StudentSpace</div>
                    </div>
                    <div class="flex items-center gap-3">
                        <button onclick="App.renderProfile()" class="flex items-center gap-2 text-sm font-medium hover:bg-gray-100 p-2 rounded-lg transition">
                            <div class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                                ${App.currentUser.nama_lengkap.charAt(0).toUpperCase()}
                            </div>
                            <span class="hidden md:inline">${App.currentUser.nama_lengkap}</span>
                        </button>
                        <button onclick="AuthApi.logout()" class="text-gray-500 hover:text-danger p-2">
                            <i class="fas fa-sign-out-alt"></i>
                        </button>
                    </div>
                </div>
            </header>
            <main id="main-content" class="flex-1 overflow-y-auto relative bg-gray-50">${content}</main>
            <nav class="bg-white border-t border-gray-200 flex-none pb-safe z-20">
                <div class="max-w-7xl mx-auto flex justify-around md:justify-center md:gap-10">
                    <button onclick="App.switchTab('kanban')" class="p-3 flex flex-col items-center gap-1 ${App.currentView === 'kanban' ? 'text-primary' : 'text-gray-400'} hover:text-primary transition w-full md:w-auto">
                        <i class="fas fa-tasks text-lg"></i>
                        <span class="text-xs font-medium">Tugas</span>
                    </button>
                    <button onclick="App.switchTab('calendar')" class="p-3 flex flex-col items-center gap-1 ${App.currentView === 'calendar' ? 'text-primary' : 'text-gray-400'} hover:text-primary transition w-full md:w-auto">
                        <i class="fas fa-calendar-alt text-lg"></i>
                        <span class="text-xs font-medium">Kalendar</span>
                    </button>
                    <button onclick="App.switchTab('notes')" class="p-3 flex flex-col items-center gap-1 ${App.currentView === 'notes' ? 'text-primary' : 'text-gray-400'} hover:text-primary transition w-full md:w-auto">
                        <i class="fas fa-sticky-note text-lg"></i>
                        <span class="text-xs font-medium">Catatan</span>
                    </button>
                </div>
            </nav>
            <div class="absolute bottom-20 right-3 md:bottom-12 group z-40 flex flex-col items-end">
                <div id="fab-options" class="flex flex-col gap-2 mb-4 items-end opacity-0 pointer-events-none transition-all duration-300 transform translate-y-4">
                    <button onclick="App.renderForm('catatan')" class="bg-white text-gray-700 shadow-lg px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-50"><i class="fas fa-sticky-note text-yellow-500"></i> Catatan</button>
                    <button onclick="App.renderForm('acara')" class="bg-white text-gray-700 shadow-lg px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-50"><i class="fas fa-calendar text-blue-500"></i> Acara</button>
                    <button onclick="App.renderForm('tugas')" class="bg-white text-gray-700 shadow-lg px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-50"><i class="fas fa-check-circle text-green-500"></i> Tugas</button>
                </div>
                <button id="fab-main" onclick="App.toggleFab()" class="bg-primary hover:bg-indigo-700 text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-2xl transition-transform active:scale-95"><i class="fas fa-plus transition-transform duration-300" id="fab-icon"></i></button>
            </div>
        `;
    },

    toggleFab: () => {
        const opts = document.getElementById('fab-options');
        const icon = document.getElementById('fab-icon');
        if (opts.classList.contains('opacity-0')) {
            opts.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            icon.classList.add('rotate-45');
        } else {
            opts.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
            icon.classList.remove('rotate-45');
        }
    },

    switchTab: (view) => {
        App.currentView = view;
        App.doneLimit = 5;
        App.renderHome();
    },

    showModal: (content) => {
        const modal = document.getElementById('modal-layer');
        modal.innerHTML = `
            <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up max-h-[90vh] flex flex-col">
                ${content}
            </div>
        `;
        modal.classList.remove('hidden');
    },

    closeModal: () => {
        document.getElementById('modal-layer').classList.add('hidden');
    },


    renderProfile: () => {
        const u = App.currentUser;
        const html = `
            <div class="p-6">
                 <h3 class="font-bold text-lg mb-4 text-center">Profil Pengguna</h3>
                 <form onsubmit="event.preventDefault(); App.handleUpdateProfile(this)">
                    <div class="space-y-4">
                        <div><label class="text-xs font-bold text-gray-500">Nama Lengkap</label><input type="text" name="nama_lengkap" value="${u.nama_lengkap}" class="w-full border p-2 rounded"></div>
                        <div><label class="text-xs font-bold text-gray-500">Email</label><input type="email" name="email" value="${u.email}" class="w-full border p-2 rounded"></div>
                        <div><label class="text-xs font-bold text-gray-500">Password</label><input type="password" name="password" value="" class="w-full border p-2 rounded"></div>
                        <button type="submit" class="w-full bg-primary text-white py-2 rounded font-bold">Update Profil</button>
                        <hr class="border-gray-200 my-2">
                        <button type="button" onclick="App.handleDeleteAccount()" class="w-full bg-red-100 text-red-600 py-2 rounded font-bold text-xs hover:bg-red-200">Hapus Akun Permanen</button>
                    </div>
                 </form>
                 <div class="mt-4 text-center"><button onclick="App.closeModal()" class="text-gray-500 text-sm hover:bg-gray-100 px-4 py-2 rounded">Tutup</button></div>
            </div>
        `;
        App.showModal(html);
    },

    handleUpdateProfile: async (form) => {
        nama_lengkap = form.nama_lengkap.value;
        nama_lengkap = nama_lengkap == App.currentUser.nama_lengkap || nama_lengkap == null || nama_lengkap == "" ? null : nama_lengkap;

        email = form.email.value;
        email = email == App.currentUser.email || email == null || email == "" ? null : email;

        password = form.password.value;
        password = password == App.currentUser.password || password == null || password == "" ? null : password;

        newData = await AuthApi.updateProfile(email, password, nama_lengkap);
        App.currentUser = newData.pengguna;
        alert('Profil diperbarui');
        App.closeModal();
        App.renderHome();
    },

    handleDeleteAccount: async () => {
        if (confirm('PERINGATAN: Tindakan ini tidak dapat dibatalkan. Semua data anda akan hilang. Lanjutkan?')) {
            await AuthApi.delete();
            App.closeModal();
        }
    },


    buildKanbanView: async () => {
        const tasks = await TugasApi.list();

        let kanbanHtml = `<div class="min-h-full flex flex-col md:flex-row gap-4 p-4 items-start">`;

        statuses.forEach(status => {
            const isLast = status.value === 'selesai';
            let statusTasks = tasks.filter(t => t.status === status.value);
            let hasMore = false;

            if (isLast) {
                statusTasks.sort((a, b) => b.id_tugas - a.id_tugas);
                if (statusTasks.length > App.doneLimit) {
                    hasMore = true;
                    statusTasks = statusTasks.slice(0, App.doneLimit);
                }
            } else {
                statusTasks.sort((a, b) => {
                    if (b.prioritas_level !== a.prioritas_level) {
                        return b.prioritas_level - a.prioritas_level;
                    }
                    return new Date(a.deadline) - new Date(b.deadline);
                });
            }

            kanbanHtml += `
                <div class="flex-1 min-w-[300px] flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 w-full h-auto self-start">
                    <div class="p-3 border-b flex justify-between items-center rounded-t-xl" style="background-color: ${status.kode_warna}">
                        <h3 class="font-bold text-white">${status.nama}</h3>
                        <span class="bg-white/20 text-white px-2 py-0.5 rounded-full text-xs font-bold">${statusTasks.length}</span>
                    </div>
                    <div class="p-3 space-y-3">
                        ${statusTasks.length === 0 ? '<div class="text-center text-gray-400 py-10 text-sm">Tidak ada tugas</div>' : ''}
                        ${statusTasks.map(task => {
                const deadlineDate = new Date(task.deadline);
                const isOverdue = deadlineDate < new Date() && status.value !== 'selesai';

                return `
                            <div onclick="App.renderTaskDetail(${task.id_tugas})" class="bg-white border hover:shadow-md transition cursor-pointer p-3 rounded-lg relative group ${isOverdue ? 'border-red-300' : 'border-gray-200'}">
                                <div class="flex justify-between items-start mb-2">
                                    <span class="text-xs px-2 py-0.5 rounded text-white" style="background-color: ${task.prioritas_detail.kode_warna}">${task.prioritas_detail.nama}</span>
                                    ${task.kategori_nama ? `<span class="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">${task.kategori_nama}</span>` : ''}
                                </div>
                                <h4 class="font-semibold text-gray-800 ${status.value === 'selesai' ? 'line-through text-gray-500' : ''}">${task.judul}</h4>
                                <div class="mt-3 flex items-center text-xs text-gray-500">
                                    <i class="far fa-clock mr-1 ${isOverdue ? 'text-red-500' : ''}"></i> ${Utils.formatDateTime(task.deadline)}
                                </div>
                                <div class="absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 transition">
                                    ${statuses.map(s => {
                    if (s.value === task.status) return '';
                    return `<button onclick="event.stopPropagation(); App.updateTaskStatus(${task.id_tugas}, '${s.value}')" class="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center bg-white hover:bg-gray-100 shadow-sm text-xs font-bold transition-transform hover:scale-110 mb-1" title="Pindah ke ${s.nama}"><i class="fas fa-arrow-right font-bold" style="color:${s.kode_warna}"></i></button>`
                }).join('')}
                                </div>
                            </div>
                            `;
            }).join('')}
                        ${hasMore ? `<button onclick="App.loadMoreDone()" class="w-full py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-semibold transition">Lihat Lebih Banyak</button>` : ''}
                    </div>
                </div>
            `;
        });
        kanbanHtml += `</div>`;
        return kanbanHtml;
    },

    loadMoreDone: () => {
        App.doneLimit += 5;
        App.renderHome();
    },

    updateTaskStatus: async (taskId, newStatus) => {
        await TugasApi.update({ "status": newStatus }, taskId);
        App.renderHome();
    },


    buildCalendarView: async () => {
        const weekDates = Utils.getWeekRange(App.calendarStartDate);
        const events = await AcaraApi.list();
        const tasks = await TugasApi.list();

        let calHtml = `
        <div class="min-h-full flex flex-col p-4">
            <div class="flex justify-between items-center mb-4">
                <button onclick="App.calendarPrevWeek()" class="p-2 bg-white rounded shadow text-gray-600 hover:text-primary"><i class="fas fa-chevron-left"></i></button>
                <h3 class="font-bold text-lg">${weekDates[0].toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} - ${weekDates[6].toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</h3>
                <button onclick="App.calendarNextWeek()" class="p-2 bg-white rounded shadow text-gray-600 hover:text-primary"><i class="fas fa-chevron-right"></i></button>
            </div>
        `;
        calHtml += `<div class="grid grid-cols-1 md:grid-cols-7 gap-4 auto-rows-min">`;

        weekDates.forEach((date, index) => {
            const dateStr = Utils.toLocalYyyyMmDd(date);
            const isToday = date.toDateString() === new Date().toDateString();

            const dayEvents = events.filter(e => {
                const start = e.waktu_mulai.split('T')[0];
                const end = e.waktu_selesai.split('T')[0];
                return dateStr >= start && dateStr <= end;
            });
            const dayTasks = tasks.filter(t => t.deadline.split('T')[0] === dateStr);

            calHtml += `
                <div class="bg-white rounded-lg border ${isToday ? 'border-primary shadow-md' : 'border-gray-200'} min-h-[150px] flex flex-col">
                    <div class="p-2 border-b bg-gray-50 text-center">
                        <span class="block text-xs uppercase font-bold text-gray-500">${date.toLocaleDateString('id-ID', { weekday: 'short' })}</span>
                        <span class="block text-lg font-bold ${isToday ? 'text-primary' : 'text-gray-800'}">${date.getDate()}</span>
                    </div>
                    <div class="p-2 space-y-2 flex-1">
                        ${dayEvents.map(ev => `<div onclick="App.renderEventDetail(${ev.id_acara})" class="bg-blue-100 text-blue-800 text-xs p-1.5 rounded cursor-pointer hover:bg-blue-200 border-l-2 border-blue-500 whitespace-normal break-words">${ev.judul}</div>`).join('')}
                        ${dayTasks.map(t => `<div onclick="App.renderTaskDetail(${t.id_tugas})" class="bg-green-50 text-green-800 text-xs p-1.5 rounded cursor-pointer hover:bg-green-100 border-l-2 border-green-500 whitespace-normal break-words ${t.status === 'selesai' ? 'line-through opacity-60' : ''}"><i class="fas fa-check-circle text-[10px] mr-1"></i>${t.judul}</div>`).join('')}
                    </div>
                </div>
            `;
        });
        calHtml += `</div></div>`;
        return calHtml;
    },

    calendarPrevWeek: () => {
        App.calendarStartDate.setDate(App.calendarStartDate.getDate() - 7);
        App.renderHome();
    },

    calendarNextWeek: () => {
        App.calendarStartDate.setDate(App.calendarStartDate.getDate() + 7);
        App.renderHome();
    },


    buildNotesView: async () => {
        const notes = await CatatanApi.list();
        return `
            <div class="h-full p-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    ${notes.length === 0 ? '<p class="col-span-full text-center text-gray-400 mt-10">Belum ada catatan.</p>' : ''}
                    ${notes.map(note => `
                        <div onclick="App.renderNoteDetail(${note.id_catatan})" class="bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 p-4 rounded-xl shadow-sm cursor-pointer transition h-48 flex flex-col relative overflow-hidden">
                            <div class="absolute top-0 right-0 w-8 h-8 bg-yellow-200 rounded-bl-xl z-10"></div>
                            <h3 class="font-bold text-lg text-gray-800 mb-2 truncate">${note.judul}</h3>
                            <p class="text-sm text-gray-600 overflow-hidden text-ellipsis flex-1">${note.isi.substring(0, 100)}...</p>
                            <div class="mt-2 text-xs text-gray-400 flex justify-between">
                                <span>${Utils.formatDate(note.created_at)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },


    renderTaskDetail: async (id) => {
        const task = await TugasApi.retrieve(id);
        const links = task.links;
        const status = statuses.find(s => s.value == task.status);
        const prior = task.prioritas_detail;
        let categoryName = task.kategori_nama || "-";

        let html = `
            <div class="p-6">
                <div class="flex justify-between items-start mb-4">
                    <span class="px-2 py-1 rounded text-xs font-bold text-white" style="background:${prior.kode_warna}">${prior.nama}</span>
                    <div class="flex gap-2">
                        <button onclick="App.renderForm('tugas', ${task.id_tugas})" class="text-blue-500 hover:bg-blue-50 p-1 rounded"><i class="fas fa-edit"></i></button>
                        <button onclick="App.deleteItem('tugas', ${task.id_tugas})" class="text-red-500 hover:bg-red-50 p-1 rounded"><i class="fas fa-trash"></i></button>
                        <button onclick="App.closeModal()" class="text-gray-500 hover:bg-gray-100 p-1 rounded"><i class="fas fa-times"></i></button>
                    </div>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">${task.judul}</h2>
                <div class="text-sm text-gray-500 mb-4 space-y-2">
                    <div class="flex gap-4"><span><i class="far fa-clock text-gray-400"></i> Deadline: ${Utils.formatDateTime(task.deadline)}</span></div>
                    <div class="flex gap-4"><span><i class="fas fa-info-circle text-gray-400"></i> Status: ${status.nama}</span></div>
                     <div class="flex gap-4"><span><i class="fas fa-folder text-gray-400"></i> Kategori: ${categoryName}</span></div>
                </div>
                <div class="bg-gray-50 p-4 rounded-lg text-gray-700 mb-4 whitespace-pre-wrap">${task.deskripsi || '-'}</div>
                ${links.length > 0 ? `
                <div class="mb-4"><h4 class="font-bold text-sm mb-2">Tautan:</h4><div class="flex flex-wrap gap-2">
                        ${links.map(l => `<a href="${l.url}" target="_blank" class="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm hover:bg-blue-100 flex items-center gap-1"><i class="fas fa-link text-xs"></i> ${l.label}</a>`).join('')}
                </div></div>` : ''}
            </div>
        `;
        App.showModal(html);
    },


    renderEventDetail: async (id) => {
        const evt = await AcaraApi.retrieve(id);
        const links = evt.links;

        let html = `
            <div class="p-6">
                <div class="flex justify-between items-start mb-4">
                    <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">Acara</span>
                    <div class="flex gap-2">
                        <button onclick="App.renderForm('acara', ${evt.id_acara})" class="text-blue-500 hover:bg-blue-50 p-1 rounded"><i class="fas fa-edit"></i></button>
                        <button onclick="App.deleteItem('acara', ${evt.id_acara})" class="text-red-500 hover:bg-red-50 p-1 rounded"><i class="fas fa-trash"></i></button>
                        <button onclick="App.closeModal()" class="text-gray-500 hover:bg-gray-100 p-1 rounded"><i class="fas fa-times"></i></button>
                    </div>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">${evt.judul}</h2>
                <div class="text-sm text-gray-500 mb-4 space-y-1">
                    <div class="flex items-center gap-2"><i class="far fa-calendar-check text-green-500"></i> Mulai: ${Utils.formatDateTime(evt.waktu_mulai)}</div>
                    <div class="flex items-center gap-2"><i class="far fa-calendar-times text-red-500"></i> Selesai: ${Utils.formatDateTime(evt.waktu_selesai)}</div>
                </div>
                <div class="bg-gray-50 p-4 rounded-lg text-gray-700 whitespace-pre-wrap mb-4">${evt.deskripsi || '-'}</div>
                ${links.length > 0 ? `
                <div class="mb-4"><h4 class="font-bold text-sm mb-2">Tautan:</h4><div class="flex flex-wrap gap-2">
                        ${links.map(l => `<a href="${l.url}" target="_blank" class="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm hover:bg-blue-100 flex items-center gap-1"><i class="fas fa-link text-xs"></i> ${l.label}</a>`).join('')}
                </div></div>` : ''}
            </div>
        `;
        App.showModal(html);
    },

    renderNoteDetail: async (id) => {
        const note = await CatatanApi.retrieve(id);
        const links = note.links;

        let html = `
            <div class="p-6 h-[80vh] flex flex-col">
                <div class="flex justify-between items-center mb-4 border-b pb-2">
                    <div>
                        <h2 class="text-xl font-bold text-gray-800">${note.judul}</h2>
                        <p class="text-xs text-gray-400">Dibuat: ${Utils.formatDateTime(note.created_at)}</p>
                        <p class="text-xs text-gray-400">Diperbarui: ${Utils.formatDateTime(note.updated_at)}</p>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="App.renderForm('catatan', ${note.id_catatan})" class="text-blue-500 hover:bg-blue-50 p-1 rounded"><i class="fas fa-edit"></i></button>
                        <button onclick="App.deleteItem('catatan', ${note.id_catatan})" class="text-red-500 hover:bg-red-50 p-1 rounded"><i class="fas fa-trash"></i></button>
                        <button onclick="App.closeModal()" class="text-gray-500 hover:bg-gray-100 p-1 rounded"><i class="fas fa-times"></i></button>
                    </div>
                </div>
                <div class="flex-1 overflow-y-auto whitespace-pre-wrap font-mono text-sm text-gray-700 mb-4">${note.isi}</div>
                 ${links.length > 0 ? `
                <div class="border-t pt-2"><h4 class="font-bold text-sm mb-2">Tautan:</h4><div class="flex flex-wrap gap-2">
                        ${links.map(l => `<a href="${l.url}" target="_blank" class="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm hover:bg-blue-100 flex items-center gap-1"><i class="fas fa-link text-xs"></i> ${l.label}</a>`).join('')}
                </div></div>` : ''}
            </div>
         `;
        App.showModal(html);
    },


    handleSaveTask: async (form, id) => {
        const links = App.extractLinks(form);

        const data = {
            judul: form.judul.value,
            deskripsi: form.deskripsi.value,
            deadline: form.deadline.value,
            kategori: form.kategori.value,
            prioritas: Number(form.prioritas.value),
            status: form.status.value,
            links: links
        };

        if (id) {
            await TugasApi.update(data, id);
        } else {
            await TugasApi.create(data);
        }

        App.closeModal();
        App.switchTab('kanban');
    },

    handleSaveEvent: async (form, id) => {
        const links = App.extractLinks(form);

        const data = {
            judul: form.judul.value,
            deskripsi: form.deskripsi.value,
            waktu_mulai: form.waktu_mulai.value,
            waktu_selesai: form.waktu_selesai.value,
            links: links
        };

        if (id) {
            await AcaraApi.update(data, id);
        } else {
            await AcaraApi.create(data);
        }

        App.closeModal();
        App.switchTab('calendar');
    },

    handleSaveNote: async (form, id) => {
        const links = App.extractLinks(form);

        const data = {
            judul: form.judul.value,
            isi: form.isi.value,
            links: links
        };

        if (id) {
            await CatatanApi.update(data, id);
        } else {
            await CatatanApi.create(data);
        }

        App.closeModal();
        App.switchTab('notes');
    },

    deleteItem: async (store, id) => {
        if (confirm('Apakah anda yakin ingin menghapus item ini?')) {
            if (store === 'tugas') await TugasApi.delete(id);
            if (store === 'acara') await AcaraApi.delete(id);
            if (store === 'catatan') await CatatanApi.delete(id);

            App.closeModal();
            App.renderHome();
        }
    },


    renderForm: async (type, id = null) => {
        let html = '';
        let data = null;
        let links = [];
        const isEdit = id !== null;

        if (type === 'tugas') {
            const cats = await KategoriApi.list();
            const priors = await PrioritasApi.list();

            if (isEdit) {
                data = await TugasApi.retrieve(id);
                links = data.links;
            }

            html = `
                <div class="p-4 border-b bg-gray-50 flex justify-between items-center">
                    <h3 class="font-bold text-lg">${isEdit ? 'Edit' : 'Tambah'} Tugas</h3>
                    <button onclick="App.closeModal()" class="text-gray-500 hover:text-gray-700"><i class="fas fa-times"></i></button>
                </div>
                <div class="p-6 overflow-y-auto">
                    <form id="form-task" onsubmit="event.preventDefault(); App.handleSaveTask(this, ${id})">
                        <div class="space-y-5">
                            <div class="relative">
                                <input type="text" name="judul" value="${data?.judul || ''}" id="t-judul" placeholder=" " class="floating-input w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary peer" required>
                                <label for="t-judul" class="absolute left-3 text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 bg-white px-1">Judul Tugas</label>
                            </div>
                            <div class="relative">
                                <textarea name="deskripsi" id="t-desc" placeholder=" " class="floating-input w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary peer h-24">${data?.deskripsi || ''}</textarea>
                                <label for="t-desc" class="absolute left-3 text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 bg-white px-1">Deskripsi</label>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-xs font-bold text-gray-500 mb-1">Deadline</label>
                                            <input type="datetime-local" name="deadline" value="${Utils.toInputDateTime(data?.deadline)}" class="w-full p-2 border rounded-lg text-sm" required>
                                        </div>
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 mb-1">Kategori</label>
                                    <div class="flex gap-1">
                                        <select name="kategori" class="w-full p-2 border rounded-lg text-sm">
                                            <option value="">Pilih...</option>
                                            ${cats.map(c => `<option value="${c.id_kategori}" ${data?.kategori == c.id_kategori ? 'selected' : ''}>${c.nama}</option>`).join('')}
                                        </select>
                                        <button type="button" onclick="App.renderCategoryList()" class="bg-gray-200 px-2 rounded hover:bg-gray-300"><i class="fas fa-cog"></i></button>
                                    </div>
                                </div>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 mb-1">Prioritas</label>
                                    <div class="flex gap-1">
                                    <select name="prioritas" class="w-full p-2 border rounded-lg text-sm">
                                        ${priors.map(p => `<option value="${p.id_prioritas}" ${(!data && p.level === 1) || (data?.prioritas_detail.id_prioritas == p.id_prioritas) ? 'selected' : ''}>${p.nama}</option>`).join('')}
                                    </select>
                                    <button type="button" onclick="App.renderPriorityList()" class="bg-gray-200 px-2 rounded hover:bg-gray-300"><i class="fas fa-cog"></i></button>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 mb-1">Status</label>
                                    <select name="status" class="w-full p-2 border rounded-lg text-sm">
                                         ${statuses.map(s => `<option value="${s.value}" ${(!data && s.value === 'belum') || (data?.status == s.value) ? 'selected' : ''}>${s.nama}</option>`).join('')}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between items-center mb-2">
                                    <label class="text-xs font-bold text-gray-500">Links (Opsional)</label>
                                    <button type="button" onclick="App.addLinkField('task-links')" class="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200"><i class="fas fa-plus"></i></button>
                                </div>
                                <div id="task-links" class="space-y-2">
                                    ${links.map(l => App.getLinkFieldHtml(l.label, l.url)).join('')}
                                </div>
                            </div>
                            <button type="submit" class="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-indigo-700">Simpan Tugas</button>
                        </div>
                    </form>
                </div>
            `;
        } else if (type === 'acara') {
            if (isEdit) {
                data = await AcaraApi.retrieve(id);
                links = data.links;
            }
            html = `
                <div class="p-4 border-b bg-gray-50 flex justify-between items-center">
                    <h3 class="font-bold text-lg">${isEdit ? 'Edit' : 'Tambah'} Acara</h3>
                    <button onclick="App.closeModal()" class="text-gray-500 hover:text-gray-700"><i class="fas fa-times"></i></button>
                </div>
                <div class="p-6 overflow-y-auto">
                    <form onsubmit="event.preventDefault(); App.handleSaveEvent(this, ${id})">
                        <div class="space-y-5">
                            <div class="relative">
                                <input type="text" name="judul" value="${data?.judul || ''}" placeholder=" " class="floating-input w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary peer" required>
                                <label class="absolute left-3 text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 bg-white px-1">Judul Acara</label>
                            </div>
                            <div class="relative">
                                <textarea name="deskripsi" placeholder=" " class="floating-input w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary peer h-24">${data?.deskripsi || ''}</textarea>
                                <label class="absolute left-3 text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 bg-white px-1">Deskripsi</label>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 mb-1">Mulai</label>
                                    <input type="datetime-local" name="waktu_mulai" value="${Utils.toInputDateTime(data?.waktu_mulai)}" class="w-full p-2 border rounded-lg text-sm" required>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 mb-1">Selesai</label>
                                    <input type="datetime-local" name="waktu_selesai" value="${Utils.toInputDateTime(data?.waktu_selesai)}" class="w-full p-2 border rounded-lg text-sm" required>
                                </div>
                            </div>
                             <div>
                                <div class="flex justify-between items-center mb-2">
                                    <label class="text-xs font-bold text-gray-500">Links (Opsional)</label>
                                    <button type="button" onclick="App.addLinkField('acara-links')" class="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200"><i class="fas fa-plus"></i></button>
                                </div>
                                <div id="acara-links" class="space-y-2">
                                    ${links.map(l => App.getLinkFieldHtml(l.label, l.url)).join('')}
                                </div>
                            </div>
                            <button type="submit" class="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-indigo-700">Simpan Acara</button>
                        </div>
                    </form>
                </div>
             `;
        } else if (type === 'catatan') {
            if (isEdit) {
                data = await CatatanApi.retrieve(id);
                links = data.links;
            }
            html = `
                <div class="p-4 border-b bg-gray-50 flex justify-between items-center">
                    <h3 class="font-bold text-lg">${isEdit ? 'Edit' : 'Tambah'} Catatan</h3>
                    <button onclick="App.closeModal()" class="text-gray-500 hover:text-gray-700"><i class="fas fa-times"></i></button>
                </div>
                <div class="p-6 overflow-y-auto">
                     <form onsubmit="event.preventDefault(); App.handleSaveNote(this, ${id})">
                        <div class="space-y-5">
                            <div class="relative">
                                <input type="text" name="judul" value="${data?.judul || ''}" placeholder=" " class="floating-input w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary peer" required>
                                <label class="absolute left-3 text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 bg-white px-1">Judul</label>
                            </div>
                            <div class="relative">
                                <textarea name="isi" placeholder=" " class="floating-input w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary peer h-40 font-mono text-sm" required>${data?.isi || ''}</textarea>
                                <label class="absolute left-3 text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 bg-white px-1">Isi Catatan</label>
                            </div>
                            <div>
                                <div class="flex justify-between items-center mb-2">
                                    <label class="text-xs font-bold text-gray-500">Links (Opsional)</label>
                                    <button type="button" onclick="App.addLinkField('catatan-links')" class="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200"><i class="fas fa-plus"></i></button>
                                </div>
                                <div id="catatan-links" class="space-y-2">
                                    ${links.map(l => App.getLinkFieldHtml(l.label, l.url)).join('')}
                                </div>
                            </div>
                            <button type="submit" class="w-full bg-yellow-500 text-white py-3 rounded-lg font-semibold hover:bg-yellow-600">Simpan Catatan</button>
                        </div>
                    </form>
                </div>
            `;
        }

        App.showModal(html);
        App.toggleFab();
    },

    getLinkFieldHtml: (label = '', url = '') => {
        return `
        <div class="flex gap-2 items-center mb-2 link-row">
            <input type="text" placeholder="Label" value="${label}" class="link-label border rounded px-2 py-1 w-1/3 text-sm">
            <input type="url" placeholder="URL https://..." value="${url}" class="link-url border rounded px-2 py-1 w-full text-sm">
            <button type="button" onclick="this.parentElement.remove()" class="text-red-500"><i class="fas fa-trash"></i></button>
        </div>`;
    },

    addLinkField: (containerId) => {
        document.getElementById(containerId).insertAdjacentHTML('beforeend', App.getLinkFieldHtml());
    },

    extractLinks: (formElement) => {
        const rows = formElement.querySelectorAll('.link-row');
        const links = [];
        rows.forEach(row => {
            const label = row.querySelector('.link-label').value;
            const url = row.querySelector('.link-url').value;
            if (label && url) links.push({ label, url });
        });
        return links;
    },


    renderCategoryList: async () => {
        const cats = await KategoriApi.list();
        let listHtml = cats.map(c => `
            <div class="flex justify-between items-center p-3 border-b last:border-0 bg-white">
                <div>
                    <div class="font-bold text-sm cursor-pointer" onclick="this.nextElementSibling.classList.toggle('hidden')">${c.nama}</div>
                    <div class="hidden text-xs text-gray-500 mt-1">${c.keterangan || '-'}</div>
                </div>
                <div class="flex gap-2">
                    <button onclick="App.editCategory(${c.id_kategori},'${c.nama}','${c.keterangan}')" class="text-blue-500 text-xs hover:bg-blue-50 p-1 rounded"><i class="fas fa-edit"></i></button>
                    <button onclick="App.deleteCategory(${c.id_kategori})" class="text-red-500 text-xs hover:bg-red-50 p-1 rounded"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');

        const html = `
            <div class="p-4 bg-gray-50 border-b flex justify-between items-center">
                <h3 class="font-bold">Kelola Kategori</h3>
                <button onclick="App.renderForm('tugas')" class="text-sm text-blue-600 hover:underline">Kembali</button>
            </div>
            <div class="p-4">
                <form onsubmit="event.preventDefault(); App.saveCategory(this)" class="mb-4 flex gap-2">
                    <input type="hidden" name="id_kategori" value=""> 
                    <input type="text" name="nama" placeholder="Nama Kategori" class="border p-2 rounded text-sm flex-1" required>
                    <input type="text" name="keterangan" placeholder="Ket" class="border p-2 rounded text-sm w-1/3">
                    <button type="submit" class="bg-primary text-white px-3 rounded hover:bg-indigo-700"><i class="fas fa-plus"></i></button>
                </form>
                <div class="border rounded-lg overflow-hidden shadow-sm max-h-[50vh] overflow-y-auto">
                    ${listHtml}
                </div>
            </div>
        `;
        App.showModal(html);
    },

    editCategory: async (id, nama, keterangan) => {
        const form = document.querySelector('#modal-layer form');
        if (form) {
            form.id_kategori.value = id;
            form.nama.value = nama;
            form.keterangan.value = keterangan;
            form.querySelector('button[type="submit"] i').className = "fas fa-save";
        }
    },

    saveCategory: async (form) => {
        const id = form.id_kategori.value;
        const data = {
            nama: form.nama.value,
            keterangan: form.keterangan.value
        };
        if (id) {
            await KategoriApi.update(data, id);
        } else {
            await KategoriApi.create(data);
        }
        App.renderCategoryList();
    },

    deleteCategory: async (id) => {
        if (confirm('Hapus kategori ini?')) {
            await KategoriApi.delete(id);
            App.renderCategoryList();
        }
    },


    renderPriorityList: async () => {
        const cats = await PrioritasApi.list();

        let listHtml = cats.length > 0 ? cats.map(c => `
        <div class="flex justify-between items-center p-3 border-b last:border-0 bg-white hover:bg-gray-50 transition-colors">
            <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full border shadow-sm" style="background-color: ${c.kode_warna}"></div>
                <div>
                    <div class="font-semibold text-sm text-gray-800">${c.nama}</div>
                    <div class="text-[10px] text-gray-500 uppercase tracking-wider">Level ${c.level} • ${c.kode_warna}</div>
                </div>
            </div>
            <div class="flex gap-1">
                <button onclick="App.editPriority(${c.id_prioritas},'${c.nama}',${c.level},'${c.kode_warna}')" 
                        class="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="App.deletePriority(${c.id_prioritas})" 
                        class="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors" title="Hapus">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('') : `<div class="p-8 text-center text-gray-400 text-sm">Belum ada data prioritas.</div>`;

        const html = `
        <div class="p-4 bg-white border-b flex justify-between items-center sticky top-0 z-10">
            <div>
                <h3 class="font-bold text-gray-800">Kelola Prioritas</h3>
            </div>
            <button onclick="App.renderForm('tugas')" class="text-sm text-blue-600 hover:underline">Kembali</button>
        </div>

        <div class="p-4">
            <form id="priorityForm" onsubmit="event.preventDefault(); App.savePriority(this)" class="mb-6 bg-gray-50 p-3 rounded-xl border border-dashed border-gray-300">
                <input type="hidden" name="id_prioritas" id="form-id" value=""> 
                
                <div class="grid grid-cols-12 gap-2 mb-2">
                    <div class="col-span-7">
                        <label class="block text-[10px] uppercase font-bold text-gray-500 mb-1 ml-1">Nama</label>
                        <input type="text" name="nama" id="form-nama" placeholder="Contoh: Penting" 
                               class="w-full border-gray-200 focus:ring-primary focus:border-primary p-2 rounded-lg text-sm border" required>
                    </div>
                    <div class="col-span-3">
                        <label class="block text-[10px] uppercase font-bold text-gray-500 mb-1 ml-1">Level</label>
                        <input type="number" name="level" id="form-level" placeholder="1" 
                               class="w-full border-gray-200 focus:ring-primary focus:border-primary p-2 rounded-lg text-sm border" required>
                    </div>
                    <div class="col-span-2">
                        <label class="block text-[10px] uppercase font-bold text-gray-500 mb-1 ml-1">Warna</label>
                        <input type="color" name="warna" id="form-warna" value="#6366f1" 
                               class="w-full h-9 border-gray-200 p-1 rounded-lg border cursor-pointer">
                    </div>
                </div>

                <div class="flex gap-2">
                    <button type="submit" id="form-submit-btn" class="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-sm transition-all">
                        <i class="fas fa-save mr-1"></i> Simpan Prioritas
                    </button>
                    <button type="button" id="form-cancel-btn" onclick="App.resetPriorityForm()" class="hidden bg-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-300">
                        Batal
                    </button>
                </div>
            </form>

            <div class="bg-white border rounded-xl shadow-sm max-h-[40vh] overflow-y-auto divide-y divide-gray-100">
                ${listHtml}
            </div>
        </div>
    `;
        App.showModal(html);
    },


    editPriority: (id, nama, level, warna) => {
        document.getElementById('form-id').value = id;
        document.getElementById('form-nama').value = nama;
        document.getElementById('form-level').value = level;
        document.getElementById('form-warna').value = warna;

        // Change Button Text and Show Cancel
        document.getElementById('form-submit-btn').innerHTML = '<i class="fas fa-check mr-1"></i> Update Prioritas';
        document.getElementById('form-cancel-btn').classList.remove('hidden');
        document.getElementById('priorityForm').classList.add('border-blue-300', 'bg-blue-50');
    },

    resetPriorityForm: () => {
        document.getElementById('form-id').value = '';
        document.getElementById('priorityForm').reset();

        // Reset Button
        document.getElementById('form-submit-btn').innerHTML = '<i class="fas fa-save mr-1"></i> Simpan Prioritas';
        document.getElementById('form-cancel-btn').classList.add('hidden');
        document.getElementById('priorityForm').classList.remove('border-blue-300', 'bg-blue-50');
    },

    savePriority: async (form) => {
        const id = form.id_prioritas.value;
        const data = {
            nama: form.nama.value,
            level: form.level.value,
            kode_warna: form.warna.value
        };
        if (id) {
            await PrioritasApi.update(data, id);
        } else {
            await PrioritasApi.create(data);
        }
        App.renderPriorityList();
    },

    deletePriority: async (id) => {
        if (confirm('Hapus prioritas ini?')) {
            await PrioritasApi.delete(id);
            App.renderPriorityList();
        }
    }
};

// Start App
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are running in PWA standalone mode
    if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('Running in standalone mode');
    }
    App.init(); // Initialize App
});