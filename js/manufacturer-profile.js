const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );


/* =========================
   CHECK LOGIN
========================= */

if (!currentUser) {

    window.location.href =
        "login.html";

}


/* =========================
   GET FORM
========================= */

const profileForm =
    document.querySelector("#profile-form");


/* =========================
   PROFILE IMAGE
========================= */

const profileImageInput =
    document.querySelector("#profile-image");

const profileImagePreview =
    document.querySelector("#profile-image-preview");

const profileImagePlaceholder =
    document.querySelector("#profile-image-placeholder");

let profileImage = "";


profileImageInput.addEventListener(
    "change",
    function () {

        const file =
            profileImageInput.files[0];

        if (!file) {
            return;
        }


        if (!file.type.startsWith("image/")) {

            alert(
                "Please select a valid image."
            );

            profileImageInput.value = "";

            return;
        }


        if (
            file.size >
            2 * 1024 * 1024
        ) {

            alert(
                "Profile picture must be smaller than 2MB."
            );

            profileImageInput.value = "";

            return;
        }


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                profileImage =
                    event.target.result;

                profileImagePreview.src =
                    profileImage;

                profileImagePreview.classList.add(
                    "has-image"
                );

                profileImagePlaceholder.style.display =
                    "none";

            };


        reader.readAsDataURL(file);

    }
);


/* =========================
   BUSINESS INFORMATION
========================= */

const businessNameInput =
    document.querySelector("#business-name");

const yearsInput =
    document.querySelector("#years");

const descriptionInput =
    document.querySelector("#description");


/* =========================
   MANUFACTURING SERVICES
========================= */

const categoryInputs =
    document.querySelectorAll(
        'input[name="category"]'
    );

const moqInput =
    document.querySelector("#moq");

const priceInput =
    document.querySelector("#price");


/* =========================
   LOCATION
========================= */

const countryInput =
    document.querySelector("#country");

const cityInput =
    document.querySelector("#city");

const addressInput =
    document.querySelector("#address");


/* =========================
   GET SAVED PROFILES
========================= */

const savedProfiles =
    JSON.parse(
        localStorage.getItem(
            "manufaManufacturerProfiles"
        )
    ) || [];


/* =========================
   FIND CURRENT PROFILE
========================= */

const savedProfile =
    savedProfiles.find(function(profile) {

        return (
            profile.userId ===
            currentUser.id
        );

    });


/* =========================
   LOAD EXISTING PROFILE
========================= */

if (savedProfile) {


    /* PROFILE IMAGE */

    if (savedProfile.profileImage) {

        profileImage =
            savedProfile.profileImage;

        profileImagePreview.src =
            profileImage;

        profileImagePreview.classList.add(
            "has-image"
        );

        profileImagePlaceholder.style.display =
            "none";

    }


    /* BUSINESS */

    businessNameInput.value =
        savedProfile.name || "";

    yearsInput.value =
        savedProfile.years || "";

    descriptionInput.value =
        savedProfile.description || "";


    /* CATEGORIES */

    const savedCategories =
        savedProfile.categories || [];


    categoryInputs.forEach(
        function(input) {

            if (
                savedCategories.includes(
                    input.value
                )
            ) {

                input.checked = true;

            }

        }
    );


    /* MOQ */

    moqInput.value =
        savedProfile.moq || "";


    /* PRICE */

    priceInput.value =
        savedProfile.price || "";


    /* LOCATION */

    countryInput.value =
        savedProfile.country || "";

    cityInput.value =
        savedProfile.city || "";

    addressInput.value =
        savedProfile.address || "";

}


/* =========================
   SAVE PROFILE
========================= */

profileForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        /* =========================
           GET BUSINESS VALUES
        ========================= */

        const businessName =
            businessNameInput.value.trim();

        const years =
            yearsInput.value;

        const description =
            descriptionInput.value.trim();


        /* =========================
           GET CATEGORIES
        ========================= */

        const categories = [];


        categoryInputs.forEach(
            function(input) {

                if (input.checked) {

                    categories.push(
                        input.value
                    );

                }

            }
        );


        /* =========================
           GET MOQ & PRICE
        ========================= */

        const moq =
            moqInput.value;

        const price =
            priceInput.value;


        /* =========================
           GET LOCATION
        ========================= */

        const country =
            countryInput.value;

        const city =
            cityInput.value.trim();

        const address =
            addressInput.value.trim();


        /* =========================
           VALIDATION
        ========================= */

        if (
            !businessName ||
            !years ||
            !description ||
            categories.length === 0 ||
            !moq ||
            !price ||
            !country ||
            !city
        ) {

            alert(
                "Please complete all required fields."
            );

            return;

        }


        /* =========================
           CREATE PROFILE
        ========================= */

        const manufacturerProfile = {

            id:
                savedProfile
                    ? savedProfile.id
                    : Date.now(),

            userId:
                currentUser.id,

            accountType:
                "manufacturer",


            /* BUSINESS */

            name:
                businessName,

            years:
                Number(years),

            description:
                description,


            /* SERVICES */

            categories:
                categories,

            moq:
                Number(moq),

            price:
                Number(price),


            /* MARKETPLACE DATA */

            rating:
                savedProfile
                    ? savedProfile.rating || 0
                    : 0,

            verified:
                savedProfile
                    ? savedProfile.verified || false
                    : false,

            responseRate:
                savedProfile
                    ? savedProfile.responseRate || 0
                    : 0,


            /* LOCATION */

            country:
                country,

            city:
                city,

            address:
                address,

            location:
                `${city}, ${country}`,


            /* IMAGE */

            profileImage:
                profileImage,


            /* STATUS */

            profileComplete:
                true

        };


        /* =========================
           FIND EXISTING PROFILE
        ========================= */

        const profileIndex =
            savedProfiles.findIndex(
                function(profile) {

                    return (
                        profile.userId ===
                        currentUser.id
                    );

                }
            );


        /* =========================
           UPDATE OR CREATE
        ========================= */

        if (profileIndex !== -1) {

            savedProfiles[profileIndex] =
                manufacturerProfile;

        } else {

            savedProfiles.push(
                manufacturerProfile
            );

        }


        /* =========================
           SAVE PROFILE DATABASE
        ========================= */

        localStorage.setItem(
            "manufaManufacturerProfiles",
            JSON.stringify(
                savedProfiles
            )
        );


        /* =========================
           UPDATE CURRENT USER
        ========================= */

        currentUser.profileComplete =
            true;

        localStorage.setItem(
            "manufaCurrentUser",
            JSON.stringify(
                currentUser
            )
        );


        /* =========================
           UPDATE USERS DATABASE
        ========================= */

        const users =
            JSON.parse(
                localStorage.getItem(
                    "manufaUsers"
                )
            ) || [];


        const userIndex =
            users.findIndex(
                function(user) {

                    return (
                        user.id ===
                        currentUser.id
                    );

                }
            );


        if (userIndex !== -1) {

            users[userIndex].profileComplete =
                true;

            localStorage.setItem(
                "manufaUsers",
                JSON.stringify(
                    users
                )
            );

        }


        /* =========================
           SUCCESS MESSAGE
        ========================= */

        if (savedProfile) {

            alert(
                "Your manufacturer profile has been updated successfully."
            );

        } else {

            alert(
                "Your manufacturer profile has been created successfully."
            );

        }


        /* =========================
           GO TO PUBLIC PROFILE
        ========================= */

        window.location.href =
            "manufacturer.html";

    }
);