const Utils = {
    formatDate: (dateString) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
    },
    formatDateTime: (dateString) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    },
    toLocalYyyyMmDd: (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },
    toInputDateTime: (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const pad = (num) => String(num).padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
    },
    getWeekRange: (date) => {
        const start = new Date(date);
        const day = start.getDay();
        const diff = start.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(start.setDate(diff));

        const days = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(monday);
            d.setDate(monday.getDate() + i);
            days.push(d);
        }
        return days;
    }
};

const Loader = {
    requestCount: 0,
    element: null,

    show() {
        if (this.requestCount === 0) {
            this.element = document.getElementById('loading-overlay');
            this.element.classList.remove('hidden');
            this.element.classList.add('flex');
        }
        this.requestCount++;
    },

    hide() {
        this.requestCount--;
        if (this.requestCount <= 0) {
            this.requestCount = 0; // Safety reset
            this.element = document.getElementById('loading-overlay');
            this.element.classList.add('hidden');
            this.element.classList.remove('flex');
        }
    }
};