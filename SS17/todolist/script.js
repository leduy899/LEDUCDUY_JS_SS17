// Khởi tạo dữ liệu từ localStorage (nếu không có thì dùng mảng rỗng)
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Lấy ra các phần tử trong HTML
const taskListElement = document.querySelector("#task-list");
const footerElement = document.querySelector("#footer");
const completedOfTotalElement = document.querySelector("#completedOfTotal");
const completedAllElement = document.querySelector("#completed-all");
const inputElement = document.querySelector("#input");
const buttonElement = document.querySelector("#button");
const buttonClearElement = document.querySelector("#button-clear");

// Hàm gộp thao tác: Lưu dữ liệu vào LocalStorage và Render lại UI
const saveAndRender = () => {
  localStorage.setItem("jobs", JSON.stringify(jobs));
  renderData();
};

// Hàm render giao diện chính
const renderData = () => {
  // 1. Xử lý hiển thị danh sách công việc
  if (jobs.length === 0) {
    taskListElement.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-center">
        <div class="bg-slate-100 dark:bg-border-dark p-4 rounded-full mb-4">
          <span class="material-symbols-outlined text-4xl text-slate-400">inbox</span>
        </div>
        <p class="text-slate-500 dark:text-slate-400 font-medium">Chưa có công việc</p>
      </div>
    `;
    footerElement.style.display = "none";
    return; // Dừng hàm tại đây nếu mảng rỗng
  }

  // Khai báo data-id="${job.id}" và thêm các class đại diện cho nút bấm để dễ dàng bắt sự kiện
  const jobMaps = jobs.map((job) => {
    return `
      <div data-id="${job.id}" class="task-item group flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-border-dark/30 rounded-lg transition-all border-b border-slate-50 dark:border-border-dark/20 last:border-0">
        <div class="flex items-center gap-4 flex-1">
          <label class="relative flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              ${job.status ? "checked" : ""}
              class="toggle-status peer h-6 w-6 cursor-pointer appearance-none rounded-full border border-slate-300 dark:border-slate-600 checked:bg-primary checked:border-primary transition-all"
            />
            <span class="material-symbols-outlined absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm pointer-events-none">check</span>
          </label>
          ${
            job.status
              ? `<s class="text-slate-700 dark:text-slate-200 font-medium">${job.name}</s>`
              : `<span class="text-slate-700 dark:text-slate-200 font-medium">${job.name}</span>`
          }
        </div>
        <div class="action-buttons flex items-center gap-1 opacity-0 transition-opacity">
          <button class="edit-btn p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
            <span class="material-symbols-outlined text-xl">edit</span>
          </button>
          <button class="delete-btn p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all">
            <span class="material-symbols-outlined text-xl">delete</span>
          </button>
        </div>
      </div>
    `;
  });

  taskListElement.innerHTML = jobMaps.join("");

  // 2. Xử lý hiển thị Footer (Bộ đếm công việc)
  footerElement.style.display = "flex";

  // Tính số lượng công việc đã xong
  const completedCount = jobs.filter((job) => job.status).length;

  if (completedCount === jobs.length) {
    completedAllElement.style.display = "flex";
    completedOfTotalElement.style.display = "none";
  } else {
    completedAllElement.style.display = "none";
    completedOfTotalElement.style.display = "flex";
    completedOfTotalElement.innerHTML = `<span class="text-sm font-medium text-slate-500 dark:text-slate-400">Đã hoàn thành:</span><span class="text-sm font-bold text-primary">${completedCount} trên ${jobs.length} công việc</span>`;
  }
};

// Gọi hàm khởi tạo dữ liệu ban đầu
renderData();

// --- XỬ LÝ CÁC SỰ KIỆN TƯƠNG TÁC ---

// 1. Thêm công việc mới
const handleAddJob = () => {
  const jobName = inputElement.value.trim();
  if (!jobName) {
    alert("Tên công việc không được để trống!");
    return;
  }

  const newJob = {
    id: Date.now(), // Dùng Date.now() làm ID để đảm bảo tính duy nhất, tránh lỗi trùng ID khi xóa phần tử
    name: jobName,
    status: false,
  };

  jobs.unshift(newJob);
  inputElement.value = "";
  saveAndRender();
};

buttonElement.addEventListener("click", handleAddJob);

// Cho phép nhấn Enter ở input để thêm công việc
inputElement.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleAddJob();
  }
});

// 2. Lắng nghe các sự kiện (Check, Edit, Delete) trong danh sách bằng Event Delegation
taskListElement.addEventListener("click", (e) => {
  // Tìm ra thẻ div chứa công việc mà người dùng vừa thao tác
  const taskItem = e.target.closest(".task-item");
  if (!taskItem) return;

  const jobId = Number(taskItem.getAttribute("data-id"));
  const jobIndex = jobs.findIndex((job) => job.id === jobId);

  if (jobIndex === -1) return;

  // Nếu click vào Checkbox -> Đổi trạng thái hoàn thành
  if (e.target.closest(".toggle-status")) {
    jobs[jobIndex].status = !jobs[jobIndex].status;
    saveAndRender();
  }

  // Nếu click vào nút Xóa -> Xóa công việc
  if (e.target.closest(".delete-btn")) {
    const isConfirm = confirm("Bạn có chắc chắn muốn xóa công việc này?");
    if (isConfirm) {
      jobs = jobs.filter((job) => job.id !== jobId);
      saveAndRender();
    }
  }

  // Nếu click vào nút Sửa -> Cập nhật tên công việc
  if (e.target.closest(".edit-btn")) {
    const currentName = jobs[jobIndex].name;
    const newName = prompt("Sửa tên công việc:", currentName);

    // Nếu người dùng nhập tên mới và không hủy Prompt
    if (newName !== null && newName.trim() !== "") {
      jobs[jobIndex].name = newName.trim();
      saveAndRender();
    }
  }
});

// 3. Xóa tất cả dữ liệu
buttonClearElement.addEventListener("click", () => {
  if (jobs.length === 0) return; // Nếu danh sách rỗng thì không làm gì cả

  const isConfirm = confirm("Bạn có xác nhận xóa tất cả dữ liệu không?");
  if (isConfirm) {
    jobs = [];
    saveAndRender();
  }
});
