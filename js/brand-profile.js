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
    document.querySelector(
        "#brand-profile-form"
    );


const brandNameInput =
    document.querySelector(
        "#brand-name"
    );


const brandCategoryInput =
    document.querySelector(
        "#brand-category"
    );


const descriptionInput =
    document.querySelector(
        "#description"
    );


const countryInput =
    document.querySelector(
        "#country"
    );


const cityInput =
    document.querySelector(
        "#city"
    );


const websiteInput =
    document.querySelector(
        "#website"
    );


const instagramInput =
    document.querySelector(
        "#instagram"
    );


/* =========================
   GET SAVED PROFILE
========================= */

const savedProfiles =
    JSON.parse(
        localStorage.getItem(
            "manufaBrandProfiles"
        )
    ) || [];


const savedProfile =
    savedProfiles.find(function(profile) {

        return (
            profile.userId === currentUser.id
        );

    });


/* =========================
   LOAD PROFILE
========================= */

if (savedProfile) {

    brandNameInput.value =
        savedProfile.brandName || "";

    brandCategoryInput.value =
        savedProfile.category || "";

    descriptionInput.value =
        savedProfile.description || "";

    countryInput.value =
        savedProfile.country || "";

    cityInput.value =
        savedProfile.city || "";

    websiteInput.value =
        savedProfile.website || "";

    instagramInput.value =
        savedProfile.instagram || "";

}


/* =========================
   SUBMIT PROFILE
========================= */

profileForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const brandName =
            brandNameInput.value.trim();


        const category =
            brandCategoryInput.value;


        const description =
            descriptionInput.value.trim();


        const country =
            countryInput.value;


        const city =
            cityInput.value.trim();


        const website =
            websiteInput.value.trim();


        const instagram =
            instagramInput.value.trim();


        /* CHECK REQUIRED FIELDS */

        if (
            !brandName ||
            !category ||
            !description ||
            !country ||
            !city
        ) {

            alert(
                "Please complete all required fields."
            );

            return;

        }


        /* CREATE PROFILE */

        const brandProfile = {

            id:
                savedProfile
                    ? savedProfile.id
                    : Date.now(),

            userId:
                currentUser.id,

            accountType:
                "brand",

            brandName:
                brandName,

            category:
                category,

            description:
                description,

            country:
                country,

            city:
                city,

            location:
                `${city}, ${country}`,

            website:
                website,

            instagram:
                instagram,

            profileComplete:
                true

        };


        /* UPDATE EXISTING PROFILE */

        const profileIndex =
            savedProfiles.findIndex(
                function(profile) {

                    return (
                        profile.userId ===
                        currentUser.id
                    );

                }
            );


        if (profileIndex !== -1) {

            savedProfiles[profileIndex] =
                brandProfile;

        } else {

            savedProfiles.push(
                brandProfile
            );

        }


        /* SAVE PROFILE */

        localStorage.setItem(
            "manufaBrandProfiles",
            JSON.stringify(
                savedProfiles
            )
        );


        /* UPDATE CURRENT USER */

        currentUser.profileComplete =
            true;


        localStorage.setItem(
            "manufaCurrentUser",
            JSON.stringify(
                currentUser
            )
        );


        /* UPDATE USER IN USER DATABASE */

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


        alert(
            "Brand profile saved successfully."
        );


        /* GO TO DASHBOARD */

        window.location.href =
            "brand-dashboard.html";

    }
);
