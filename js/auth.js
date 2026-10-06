function redirectAfterAuth(user) {

    if (user.profileComplete === true) {

        if (user.accountType === "brand") {
            window.location.href = "brand-dashboard.html";
        } else {
            window.location.href = "manufacturer-dashboard.html";
        }

    } else {

        if (user.accountType === "brand") {
            window.location.href = "brand-profile.html";
        } else {
            window.location.href = "manufacturer-profile.html";
        }

    }
}
const signupForm =
    document.querySelector("#signup-form");

const loginForm =
    document.querySelector("#login-form");


/* =========================
   SIGN UP
========================= */

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                document.querySelector("#name").value.trim();

            const email =
                document.querySelector("#signup-email").value
                    .trim()
                    .toLowerCase();

            const password =
                document.querySelector("#signup-password").value;

            const accountType =
                document.querySelector(
                    'input[name="account-type"]:checked'
                )?.value;

            const terms =
                document.querySelector("#terms").checked;


            /* CHECK FIELDS */

            if (
                !name ||
                !email ||
                !password ||
                !accountType ||
                !terms
            ) {
                alert(
                    "Please complete all required fields."
                );

                return;
            }


            /* PASSWORD LENGTH */

            if (password.length < 6) {

                alert(
                    "Password must be at least 6 characters."
                );

                return;
            }


            /* GET EXISTING USERS */

            const users =
                JSON.parse(
                    localStorage.getItem("manufaUsers")
                ) || [];


            /* CHECK DUPLICATE EMAIL */

            const existingUser =
                users.find(function(user) {

                    return user.email === email;

                });


            if (existingUser) {

                alert(
                    "An account with this email already exists."
                );

                return;
            }


            /* CREATE USER */

            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                password: password,

                accountType: accountType,

                createdAt:
                    new Date().toISOString()

            };


            /* SAVE USER */

            users.push(newUser);

            localStorage.setItem(
                "manufaUsers",
                JSON.stringify(users)
            );


            /* SAVE CURRENT USER */

            localStorage.setItem(
                "manufaCurrentUser",
                JSON.stringify(newUser)
            );


            alert(
                "Account created successfully."
            );


            /* REDIRECT */

            redirectAfterAuth(newUser);
        }
    );

}


/* =========================
   LOGIN
========================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                document.querySelector("#email").value
                    .trim()
                    .toLowerCase();

            const password =
                document.querySelector("#password").value;


            if (!email || !password) {

                alert(
                    "Please enter your email and password."
                );

                return;
            }


            /* GET USERS */

            const users =
                JSON.parse(
                    localStorage.getItem("manufaUsers")
                ) || [];


            /* FIND USER */

            const user =
                users.find(function(item) {

                    return (
                        item.email === email &&
                        item.password === password
                    );

                });


            /* USER NOT FOUND */

            if (!user) {

                alert(
                    "Incorrect email or password."
                );

                return;
            }


            /* SAVE CURRENT USER */

            localStorage.setItem(
                "manufaCurrentUser",
                JSON.stringify(user)
            );


            /* REDIRECT */

            redirectAfterAuth(user);

        }
    );

}
/* =========================
   SHOW / HIDE PASSWORD
========================= */

const showPasswordButtons =
    document.querySelectorAll(".show-password");


showPasswordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const targetId =
            button.dataset.target;

        const passwordInput =
            document.querySelector(`#${targetId}`);


        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            button.textContent = "Hide";

        } else {

            passwordInput.type = "password";

            button.textContent = "Show";

        }

    });

});