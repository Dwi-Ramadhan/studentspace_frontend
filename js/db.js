class DatabaseProvider {
    constructor() {
        this.db = null;
    }

    async connect() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(APP_CONFIG.dbName, APP_CONFIG.dbVersion);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                const txn = event.currentTarget.transaction;

                // --- CREATE TABLES ---
                if (!db.objectStoreNames.contains('pengguna')) {
                    const store = db.createObjectStore('pengguna', { keyPath: 'id_pengguna', autoIncrement: true });
                    store.createIndex('email', 'email', { unique: true });
                }
                if (!db.objectStoreNames.contains('catatan')) db.createObjectStore('catatan', { keyPath: 'id_catatan', autoIncrement: true });
                if (!db.objectStoreNames.contains('acara')) db.createObjectStore('acara', { keyPath: 'id_acara', autoIncrement: true });
                if (!db.objectStoreNames.contains('tugas')) db.createObjectStore('tugas', { keyPath: 'id_tugas', autoIncrement: true });
                if (!db.objectStoreNames.contains('kategori')) db.createObjectStore('kategori', { keyPath: 'id_kategori', autoIncrement: true });

                if (!db.objectStoreNames.contains('link')) db.createObjectStore('link', { keyPath: 'id_link', autoIncrement: true });

                // --- JUNCTION TABLES (Composite Keys) ---
                if (!db.objectStoreNames.contains('tugas_links')) db.createObjectStore('tugas_links', { keyPath: ['id_tugas', 'id_link'] });
                if (!db.objectStoreNames.contains('acara_links')) db.createObjectStore('acara_links', { keyPath: ['id_acara', 'id_link'] });
                if (!db.objectStoreNames.contains('catatan_links')) db.createObjectStore('catatan_links', { keyPath: ['id_catatan', 'id_link'] });

                // --- STATIC DATA ---
                if (!db.objectStoreNames.contains('prioritas')) {
                    const pStore = db.createObjectStore('prioritas', { keyPath: 'id_prioritas' });
                    pStore.add({ id_prioritas: 1, nama: 'Rendah', level: 1, kode_warna: '#10B981' });
                    pStore.add({ id_prioritas: 2, nama: 'Sedang', level: 2, kode_warna: '#3B82F6' });
                    pStore.add({ id_prioritas: 3, nama: 'Penting', level: 3, kode_warna: '#EF4444' });
                } else {
                    const pStore = txn.objectStore('prioritas');
                    pStore.put({ id_prioritas: 1, nama: 'Rendah', level: 1, kode_warna: '#10B981' });
                    pStore.put({ id_prioritas: 2, nama: 'Sedang', level: 2, kode_warna: '#3B82F6' });
                    pStore.put({ id_prioritas: 3, nama: 'Penting', level: 3, kode_warna: '#EF4444' });
                }

                const statusData = [
                    { id_status: 1, nama: 'Belum Dikerjakan', urutan: 1, kode_warna: '#6B7280' },
                    { id_status: 2, nama: 'Sedang Dikerjakan', urutan: 2, kode_warna: '#3B82F6' },
                    { id_status: 3, nama: 'Selesai', urutan: 3, kode_warna: '#10B981' }
                ];

                if (!db.objectStoreNames.contains('status')) {
                    const sStore = db.createObjectStore('status', { keyPath: 'id_status' });
                    statusData.forEach(s => sStore.add(s));
                } else if (event.oldVersion < 3) {
                    const sStore = txn.objectStore('status');
                    statusData.forEach(s => sStore.put(s));
                }
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve(this.db);
            };

            request.onerror = (event) => reject(event.target.error);
        });
    }

    async getAll(storeName) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getById(storeName, id) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.get(Number(id));
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async add(storeName, data) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.add(data);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async update(storeName, data) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.put(data);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async delete(storeName, id) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.delete(id);
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    async query(storeName, key, value) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.getAll();
            request.onsuccess = () => {
                const results = request.result.filter(item => item[key] === value);
                resolve(results);
            };
            request.onerror = () => reject(request.error);
        });
    }
}

// Instantiate Global DB
const db = new DatabaseProvider();