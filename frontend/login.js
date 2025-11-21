async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("message");

    if (!email || !password) {
        msg.innerText = "All fields are required!";
        return;
    }

    try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!data.success) {
            msg.innerText = data.message;
            return;
        }

        // Save token
        localStorage.setItem("token", data.data.token);

        msg.style.color = "green";
        msg.innerText = "Login successful! Redirecting...";

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1200);

    } catch (err) {
        msg.innerText = "Server error!";
    }
}
