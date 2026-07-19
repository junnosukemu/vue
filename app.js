const { createApp } = Vue;

createApp({
  data() {
    return {
      items: [],
      loading: true,
      errorMessage: "",
      lastUpdated: "",
    };
  },

  computed: {
    statusText() {
      if (this.loading) return "読み込み中";
      if (this.errorMessage) return "取得できませんでした";
      return `${this.items.length}件を表示中`;
    },
  },

  mounted() {
    this.loadNotes();
  },

  methods: {
    async loadNotes() {
      this.loading = true;
      this.errorMessage = "";

      try {
        const configuredUrl = window.APP_CONFIG.apiBaseUrl.trim();
        const apiBaseUrl = configuredUrl || `${window.location.protocol}//${window.location.hostname}:30000`;
        const response = await axios.get(`${apiBaseUrl}/notes_from_b`);

        if (!Array.isArray(response.data)) {
          throw new Error("APIから想定と異なるデータが返されました。");
        }

        this.items = response.data;
        this.lastUpdated = new Intl.DateTimeFormat("ja-JP", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date());
      } catch (error) {
        this.items = [];
        this.errorMessage = error.response?.data?.error || error.message;
      } finally {
        this.loading = false;
      }
    },
  },
}).mount("#app");
