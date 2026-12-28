// Register Form
const registerForm = document.getElementById("register-form");

if (registerForm) {
  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    try {
      // Send registration data to backend
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      message.textContent = "Registration successful! You can now login.";
      message.style.color = "green";

      registerForm.reset();
    } catch (error) {
      message.textContent = error.message;
      message.style.color = "red";

      console.error(error);
    }
  });
}

// Login Form
const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    try {
      // Send login data to backend
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      // Save JWT token in sessionStorage
      sessionStorage.setItem("token", data.token);

      message.textContent = "Login successful!";
      message.style.color = "green";

      // Redirect to homepage
      setTimeout(function () {
        window.location.href = "../homepagee/index.html";
      }, 1000);
    } catch (error) {
      message.textContent = error.message;
      message.style.color = "red";

      console.error(error);
    }
  });
}
