class AuthService {
    static async login(email, password) {
        const users = await db.getAll('pengguna');
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('user_session', JSON.stringify(user));
            return user;
        }
        throw new Error("Email atau password salah.");
    }

    static async register(data) {
        const users = await db.getAll('pengguna');
        if (users.find(u => u.email === data.email)) {
            throw new Error("Email sudah terdaftar.");
        }
        await db.add('pengguna', data);
    }

    static getCurrentUser() {
        return JSON.parse(localStorage.getItem('user_session'));
    }

    static logout() {
        localStorage.removeItem('user_session');
        App.renderLogin();
    }

    static async updateProfile(data) {
        await db.update('pengguna', data);
        localStorage.setItem('user_session', JSON.stringify(data));
    }

    static async deleteAccount(id) {
        await db.delete('pengguna', id);
        this.logout();
    }
}

class DataService {
    // Helper untuk mengambil links berdasarkan junction table
    static async getLinksForEntity(entityName, entityIdKey, entityId) {
        const junctionTable = `${entityName}_links`; // e.g. tugas_links
        const relations = await db.query(junctionTable, entityIdKey, entityId);

        const links = [];
        for (const rel of relations) {
            const link = await db.getById('link', rel.id_link);
            if (link) links.push(link);
        }
        return links;
    }

    static async getTasks(userId) {
        let tasks = await db.query('tugas', 'id_pengguna', userId);
        const statuses = await db.getAll('status');
        const priorities = await db.getAll('prioritas');
        const categories = await db.getAll('kategori');

        // Manual JOIN untuk links
        const enrichedTasks = await Promise.all(tasks.map(async t => {
            const links = await DataService.getLinksForEntity('tugas', 'id_tugas', t.id_tugas);

            return {
                ...t,
                status_detail: statuses.find(s => s.id_status == t.id_status) || {},
                prioritas_detail: priorities.find(p => p.id_prioritas == t.id_prioritas) || { nama: 'Unknown', kode_warna: '#ccc' },
                kategori_detail: categories.find(c => c.id_kategori == t.id_kategori),
                links: links // Attach link objects
            };
        }));

        return enrichedTasks;
    }

    static async getCategories(userId) {
        return await db.query('kategori', 'id_pengguna', userId);
    }

    static async getEvents(userId) {
        const events = await db.query('acara', 'id_pengguna', userId);

        return await Promise.all(events.map(async e => {
            const links = await DataService.getLinksForEntity('acara', 'id_acara', e.id_acara);
            return { ...e, links };
        }));
    }

    static async getNotes(userId) {
        const notes = await db.query('catatan', 'id_pengguna', userId);

        return await Promise.all(notes.map(async n => {
            const links = await DataService.getLinksForEntity('catatan', 'id_catatan', n.id_catatan);
            return { ...n, links };
        }));
    }
}