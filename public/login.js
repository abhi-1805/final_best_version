// login.js  (Firebase v10 – ES Module)

// 🔹 Firebase imports (MODULE VERSION)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1baO2uIp0XPBdB3-BV2iGpjzv2DeZlvw",
  authDomain: "infinitelearning-de560.firebaseapp.com",
  projectId: "infinitelearning-de560",
  storageBucket: "infinitelearning-de560.appspot.com",
  messagingSenderId: "292060806756",
  appId: "1:292060806756:web:01125eb95c6f86f4272971",
  measurementId: "G-XSFPLFBZQD"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

console.log("✅ Firebase initialized successfully");

// ================= DOM LOGIC =================
document.addEventListener("DOMContentLoaded", () => {

  const signUpButton = document.getElementById("signUpButton");
  const signInButton = document.getElementById("signInButton");
  const alreadyAccountLink = document.getElementById("alreadyAccount");

  const signInFormBox = document.getElementById("SignIn");
  const signUpFormBox = document.getElementById("signup");

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  // 🔹 Toggle forms
  signUpButton.addEventListener("click", (e) => {
    e.preventDefault();
    signInFormBox.style.display = "none";
    signUpFormBox.style.display = "block";
  });

  signInButton.addEventListener("click", (e) => {
    e.preventDefault();
    signUpFormBox.style.display = "none";
    signInFormBox.style.display = "block";
  });

  alreadyAccountLink.addEventListener("click", (e) => {
    e.preventDefault();
    signUpFormBox.style.display = "none";
    signInFormBox.style.display = "block";
  });

  // ================= SIGN UP =================
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("signupPassword").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const formData = {
      firstName: document.getElementById("fName").value,
      lastName: document.getElementById("branch").value,
      age: document.getElementById("year").value,
      email: document.getElementById("signupEmail").value,   // REAL EMAIL
      rollNo: document.getElementById("rollno").value,
      password: password
    };

    try {
      const response = await fetch(
        "https://backend-vlnh.onrender.com/api/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Signup successful! Please login.");
        signupForm.reset();
        signUpFormBox.style.display = "none";
        signInFormBox.style.display = "block";
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error during signup");
    }
  });

  // ================= LOGIN =================
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = {
      email: document.getElementById("loginEmail").value,
      password: document.getElementById("loginPassword").value
    };

    try {
      const response = await fetch(
        "https://backend-vlnh.onrender.com/api/signin",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        alert("Login successful!");
        window.location.href = "home.html";
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error during login");
    }
  });

});
