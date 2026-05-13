// js/feed.js – Feed page: create post, render posts, like/save

function initFeed() {
  const postsFeed = document.getElementById("postsFeed");
  if (!postsFeed) return;

  // Use dummy data; in production, fetch from Firestore
  let posts = [...dummyData.posts];

  function renderPosts() {
    postsFeed.innerHTML = posts
      .map(
        (post, index) => `
      <div class="post-card glass-card" data-aos="fade-up">
        <div class="post-header">
          <div class="post-user">
            <img src="${post.profileImage}" alt="${post.username}" class="post-avatar">
            <div>
              <span class="post-username">@${post.username}</span>
              <span class="post-destination"><i class="fas fa-map-marker-alt"></i> ${post.destination}</span>
            </div>
          </div>
        </div>
        <img src="${post.imageUrl}" alt="Post image" class="post-image" onerror="this.src='https://via.placeholder.com/600x400?text=Image+Not+Found'">
        <div class="post-actions">
          <button class="post-action like-btn ${post.liked ? "liked" : ""}" data-index="${index}">
            <i class="fa${post.liked ? "s" : "r"} fa-heart"></i> <span>${post.likes}</span>
          </button>
          <button class="post-action comment-btn"><i class="far fa-comment"></i></button>
          <button class="post-action save-btn ${post.saved ? "saved" : ""}" data-index="${index}">
            <i class="fa${post.saved ? "s" : "r"} fa-bookmark"></i>
          </button>
        </div>
        <div class="post-caption">
          <strong>@${post.username}</strong> ${post.caption}
        </div>
      </div>
    `,
      )
      .join("");

    // Add event listeners
    document.querySelectorAll(".like-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const idx = this.dataset.index;
        posts[idx].liked = !posts[idx].liked;
        posts[idx].likes += posts[idx].liked ? 1 : -1;
        this.classList.toggle("liked");
        this.querySelector("i").className = posts[idx].liked
          ? "fas fa-heart"
          : "far fa-heart";
        this.querySelector("span").textContent = posts[idx].likes;
        this.classList.add("like-animation");
        setTimeout(() => this.classList.remove("like-animation"), 300);
      });
    });
    document.querySelectorAll(".save-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const idx = this.dataset.index;
        posts[idx].saved = !posts[idx].saved;
        this.classList.toggle("saved");
        this.querySelector("i").className = posts[idx].saved
          ? "fas fa-bookmark"
          : "far fa-bookmark";
      });
    });
  }

  renderPosts();

  // Create post toggle
  const createTrigger = document.getElementById("createPostTrigger");
  const formExpanded = document.getElementById("postFormExpanded");
  if (createTrigger && formExpanded) {
    createTrigger.addEventListener("click", () => {
      formExpanded.style.display =
        formExpanded.style.display === "none" ? "flex" : "none";
    });
    document.getElementById("cancelPostBtn").addEventListener("click", () => {
      formExpanded.style.display = "none";
    });
    document.getElementById("submitPostBtn").addEventListener("click", () => {
      const caption = document.getElementById("postCaption").value.trim();
      const imageUrl = document.getElementById("postImageUrl").value.trim();
      const destination = document
        .getElementById("postDestination")
        .value.trim();
      if (!caption && !imageUrl) return alert("Add a caption or image.");

      const newPost = {
        username: "you",
        profileImage:
          document.getElementById("feedUserAvatar")?.src ||
          "https://ui-avatars.com/api/?name=You&background=ff6b35&color=fff&size=44",
        imageUrl:
          imageUrl ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
        caption: caption || "My new adventure!",
        destination: destination || "Somewhere beautiful",
        likes: 0,
        liked: false,
        saved: false,
      };
      posts.unshift(newPost);
      renderPosts();
      formExpanded.style.display = "none";
      document.getElementById("postCaption").value = "";
      document.getElementById("postImageUrl").value = "";
      document.getElementById("postDestination").value = "";
    });
  }

  // Load more dummy (simulate)
  document.getElementById("loadMoreBtn")?.addEventListener("click", () => {
    alert("In production, this would load more posts from Firestore.");
  });
}

// Auto-init if on feed page
if (document.getElementById("postsFeed")) {
  document.addEventListener("DOMContentLoaded", initFeed);
}
