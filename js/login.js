/*=========================================
      سامانه مدرسه هوشمند دخترانه
      login.js نسخه 2
==========================================*/

// -------------------------
// عناصر صفحه
// -------------------------

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");

// -------------------------
// نمایش و مخفی کردن رمز
// -------------------------

togglePassword.addEventListener("click", () => {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        passwordInput.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// -------------------------
// ورود
// -------------------------

loginBtn.addEventListener("click", async () => {

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === "" || password === "") {

        alert("لطفاً نام کاربری و رمز عبور را وارد کنید.");

        return;

    }

    try {

        const response = await fetch("data/users.json");

        const users = await response.json();

        const user = users.find(item =>

            item.username === username &&
            item.password === password

        );

        if (!user) {

            alert("نام کاربری یا رمز عبور اشتباه است.");

            return;

        }

        // ذخیره اطلاعات کاربر

        localStorage.setItem("currentUser", JSON.stringify(user));

        // هدایت به پنل مناسب

        switch (user.role) {

            case "teacher":

                window.location.href = "teacher.html";
                break;

            case "student":

                window.location.href = "student.html";
                break;

            case "parent":

                window.location.href = "parent.html";
                break;

            default:

                alert("نقش کاربر مشخص نیست.");

        }

    }

    catch (error) {

        console.error(error);

        alert("خطا در خواندن اطلاعات کاربران.");

    }

});
