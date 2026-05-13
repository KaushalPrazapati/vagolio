// js/auth.js – Handles login and signup with Firebase

document.addEventListener("DOMContentLoaded", () => {
  // Login form
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const submitBtn = document.getElementById("loginSubmitBtn");
      const btnText = submitBtn.querySelector(".btn-text");
      const btnLoader = submitBtn.querySelector(".btn-loader");
      const errorDiv = document.getElementById("loginError");

      if (!email || !password) {
        errorDiv.textContent = "Please fill in all fields.";
        errorDiv.style.display = "block";
        return;
      }

      btnText.style.display = "none";
      btnLoader.style.display = "block";
      submitBtn.disabled = true;
      errorDiv.style.display = "none";

      try {
        await auth.signInWithEmailAndPassword(email, password);
        window.location.href = "feed.html"; // redirect after login
      } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.style.display = "block";
      } finally {
        btnText.style.display = "";
        btnLoader.style.display = "none";
        submitBtn.disabled = false;
      }
    });
  }

  // Google login buttons
  document
    .querySelectorAll("#googleLoginBtn, #googleSignupBtn")
    .forEach((btn) => {
      btn.addEventListener("click", async () => {
        const provider = new firebase.auth.GoogleAuthProvider();
        try {
          await auth.signInWithPopup(provider);
          window.location.href = "feed.html";
        } catch (error) {
          console.error("Google login error:", error);
          const errorDiv =
            document.getElementById("loginError") ||
            document.getElementById("signupError");
          if (errorDiv) {
            errorDiv.textContent = error.message;
            errorDiv.style.display = "block";
          }
        }
      });
    });

  // Signup form
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("signupUsername").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value;
      const profileImage = document
        .getElementById("signupProfileImage")
        .value.trim();
      const vibe = document.getElementById("signupVibe").value;
      const interestsStr = document.getElementById("signupInterests").value;
      const submitBtn = document.getElementById("signupSubmitBtn");
      const btnText = submitBtn.querySelector(".btn-text");
      const btnLoader = submitBtn.querySelector(".btn-loader");
      const errorDiv = document.getElementById("signupError");
      const successDiv = document.getElementById("signupSuccess");

      if (!username || !email || !password) {
        errorDiv.textContent = "Username, email and password are required.";
        errorDiv.style.display = "block";
        return;
      }

      btnText.style.display = "none";
      btnLoader.style.display = "block";
      submitBtn.disabled = true;
      errorDiv.style.display = "none";
      successDiv.style.display = "none";

      try {
        const userCredential = await auth.createUserWithEmailAndPassword(
          email,
          password,
        );
        const user = userCredential.user;

        // Update profile
        await user.updateProfile({
          displayName: username,
          photoURL:
            profileImage ||
            `https://ui-avatars.com/api/?name=${username}&background=ff6b35&color=fff&size=200`,
        });

        // Save extra data to Firestore
        const interests = interestsStr
          ? interestsStr.split(",").map((s) => s.trim())
          : [];
        await db
          .collection("users")
          .doc(user.uid)
          .set({
            username: username,
            email: email,
            bio: "",
            travelVibe: vibe,
            budgetType: vibe === "Budget" ? "Budget" : "Mid-range",
            profileImage: profileImage || null,
            interests: interests,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          });

        successDiv.textContent = "Account created! Redirecting...";
        successDiv.style.display = "block";
        setTimeout(() => {
          window.location.href = "feed.html";
        }, 1500);
      } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.style.display = "block";
      } finally {
        btnText.style.display = "";
        btnLoader.style.display = "none";
        submitBtn.disabled = false;
      }
    });
  }
});
