const API_URL = "http://localhost:5000/api/auth";

// 🟢 تسجيل
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("registerName").value;
        const phone = document.getElementById("registerPhone").value;
        const password = document.getElementById("registerPassword").value;

        try {
            const res = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, phone, password })
            });
            const data = await res.json();

            if (res.ok) {
                alert("✅ تم التسجيل بنجاح .. قم بتسجيل الدخول الآن");
                window.location.href = "login.html";
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error("Register error:", err);
        }
    });
}

// 🟢 تسجيل الدخول
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const phone = document.getElementById("loginPhone").value;
        const password = document.getElementById("loginPassword").value;

        try {
            const res = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone, password })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem("user", JSON.stringify(data.user));
                localStorage.setItem("token", data.token);
                window.location.href = "dashboard.html";
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error("Login error:", err);
        }
    });
}const patientForm = document.getElementById("patientForm");
if (patientForm) {
  patientForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const age = document.getElementById("age").value;
    const address = document.getElementById("address").value;
    const history = document.getElementById("history").value;
    const diagnosis = document.getElementById("diagnosis").value;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name, phone, age, address, history, diagnosis })
      });
      const data = await res.json();

      if (res.ok) {
        alert("✅ تم إضافة المريض بنجاح");
        patientForm.reset();
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Patient error:", err);
    }
  });
}
