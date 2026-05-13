// js/notifications.js – Notifications page

function initNotifications() {
  const notifList = document.getElementById("notificationsList");
  if (!notifList) return;

  let notifications = JSON.parse(
    localStorage.getItem("vagolio_notifications"),
  ) || [...dummyData.notifications];

  function renderNotifications() {
    notifList.innerHTML = notifications
      .map(
        (n, i) => `
      <div class="notification-card ${n.read ? "" : "unread"}" data-index="${i}">
        <img src="${n.userImage}" alt="user">
        <div class="notif-content">
          <p class="notif-message">${n.message}</p>
          <span class="notif-time">${n.time}</span>
        </div>
        ${!n.read ? `<button class="mark-read-btn">Mark read</button>` : ""}
      </div>
    `,
      )
      .join("");

    document.querySelectorAll(".mark-read-btn").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const idx = this.closest(".notification-card").dataset.index;
        notifications[idx].read = true;
        localStorage.setItem(
          "vagolio_notifications",
          JSON.stringify(notifications),
        );
        renderNotifications();
        updateBadgeCount();
      });
    });
  }

  function updateBadgeCount() {
    const unreadCount = notifications.filter((n) => !n.read).length;
    document.querySelectorAll(".notif-badge").forEach((badge) => {
      badge.textContent = unreadCount || "";
      badge.style.display = unreadCount > 0 ? "inline" : "none";
    });
  }

  renderNotifications();
  updateBadgeCount();

  document.getElementById("markAllRead")?.addEventListener("click", () => {
    notifications.forEach((n) => (n.read = true));
    localStorage.setItem(
      "vagolio_notifications",
      JSON.stringify(notifications),
    );
    renderNotifications();
    updateBadgeCount();
  });

  document.getElementById("noNotifications")?.style.display =
    notifications.length === 0 ? "block" : "none";
}

if (document.getElementById("notificationsList")) {
  document.addEventListener("DOMContentLoaded", initNotifications);
}
