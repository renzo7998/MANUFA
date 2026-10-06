// ===============================
// HEADER AUTHIGATION
// ===============================

const headerActions =
    document.querySelector("#header-actions");

const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );


if (headerActions) {

    // ===============================
    // LOGGED OUT
    // ===============================

    if (!currentUser) {

        headerActions.innerHTML = `

            <a href="login.html">
                Login
            </a>

            <a
                href="signup.html"
                class="signup-btn"
            >
                Sign Up
            </a>

        `;

    }


    // ===============================
    // LOGGED IN
    // ===============================

    else {

        const dashboardPage =
            currentUser.accountType === "brand"
                ? "brand-dashboard.html"
                : "manufacturer-dashboard.html";

        const profilePage =
            currentUser.accountType === "brand"
                ? "brand-profile.html"
                : "manufacturer-profile.html";


        headerActions.innerHTML = `

            <a href="${dashboardPage}">
                Dashboard
            </a>

            <a
                href="${profilePage}"
                class="signup-btn"
            >
                Profile
            </a>

        `;

    }

}
// ===============================
// MANUFACTURER DATA
// ===============================

const savedProfiles =
    JSON.parse(
        localStorage.getItem("manufaManufacturerProfiles")
    ) || [];


const manufacturers =
    savedProfiles.map(function(profile) {

        return {

            id:
                profile.id,

            userId:
                profile.userId,

            name:
                profile.name,

            location:
                profile.location ||
                `${profile.city}, ${profile.country}`,

            category:
                "all",

            categories:
                ["General Manufacturing"],

            moq:
                profile.moq || 0,

            price:
                profile.price || 0,

            rating:
                profile.rating || 0,

            verified:
                profile.verified || false,

            responseRate:
                profile.responseRate || 0,

            years:
                profile.years || 0,

            profileImage:
                profile.profileImage || ""

        };

    });
// ===============================
// SELECT HTML ELEMENTS
// ===============================

const manufacturerList =
    document.querySelector("#manufacturer-list");

const resultsCount =
    document.querySelector("#results-count");

const searchInput =
    document.querySelector("#manufacturer-search");

const searchButton =
    document.querySelector("#search-btn");

const categoryFilters =
    document.querySelectorAll(
        '.filter-group input[type="checkbox"][value]'
    );

const locationFilter =
    document.querySelector("#location-filter");

const moqFilter =
    document.querySelector("#moq-filter");

const verifiedFilter =
    document.querySelector("#verified-filter");

const resetFilters =
    document.querySelector("#reset-filters");


// ===============================
// DISPLAY MANUFACTURERS
// ===============================

function displayManufacturers(list) {

    manufacturerList.innerHTML = "";

    if (list.length === 0) {

        manufacturerList.innerHTML = `
            <div class="no-results">
                No manufacturers found.
            </div>
        `;

        resultsCount.textContent = "Showing 0 manufacturers";

        return;
    }


    resultsCount.textContent =
        `Showing ${list.length} manufacturer${list.length > 1 ? "s" : ""}`;


    list.forEach(function(manufacturer) {

        const card = document.createElement("div");

        card.classList.add("manufacturer-card");


        card.innerHTML = `

           <div class="manufacturer-image">

    ${
        manufacturer.profileImage
        ? `<img
            src="${manufacturer.profileImage}"
            alt="${manufacturer.name}"
        >`
        : "Manufacturer Image"
    }

</div>
            <div class="manufacturer-info">

                <div class="manufacturer-name">

                    <h3>${manufacturer.name}</h3>

                    ${
                        manufacturer.verified
                        ? `<span class="verified-badge">VERIFIED</span>`
                        : ""
                    }

                </div>


                <p class="manufacturer-location">
                    📍 ${manufacturer.location}
                </p>


                <div class="manufacturer-details">

                    <div class="detail">
                        <span>MOQ</span>
                        <strong>${manufacturer.moq} pieces</strong>
                    </div>


                    <div class="detail">
                        <span>Starting Price</span>
                        <strong>₦${manufacturer.price.toLocaleString()}</strong>
                    </div>


                    <div class="detail">
                        <span>Rating</span>
                        <strong>⭐ ${manufacturer.rating}</strong>
                    </div>


                    <div class="detail">
                        <span>Response Rate</span>
                        <strong>${manufacturer.responseRate}%</strong>
                    </div>

                </div>


                <div class="manufacturer-extra">

                    <span>
                        🏭 ${manufacturer.years} years
                    </span>

                    <span>
                        ${manufacturer.categories.join(" • ")}
                    </span>

                </div>

                    <button
                          class="view-manufacturer"
                          data-id="${manufacturer.id}"
                        >
                            View Manufacturer
                    </button>

                </div>
        `;


        manufacturerList.appendChild(card);

    });
}


// ===============================
// INITIAL DISPLAY
// ===============================

displayManufacturers(manufacturers);

// ===============================
// SEARCH MANUFACTURERS
// ===============================

function filterManufacturers() {

    const searchTerm =
        searchInput.value.toLowerCase().trim();


    // Get selected categories
    const selectedCategories = [];

    categoryFilters.forEach(function(filter) {

        if (filter.checked) {
            selectedCategories.push(filter.value);
        }

    });


    // Get selected location
    const selectedLocation =
        locationFilter.value;


    // Get selected MOQ
    const selectedMoq =
        moqFilter.value;


    // Check verification
    const onlyVerified =
        verifiedFilter.checked;


    const filteredManufacturers =
        manufacturers.filter(function(manufacturer) {

            // SEARCH
            const matchesSearch =
    manufacturer.name
        .toLowerCase()
        .includes(searchTerm)

    ||

    manufacturer.location
        .toLowerCase()
        .includes(searchTerm)

    ||

    manufacturer.categories.some(
        function(category) {

            return category
                .toLowerCase()
                .includes(searchTerm);

        }
    );

            // CATEGORY
            const matchesCategory =
              selectedCategories.length === 0 ||
              selectedCategories.some(function(category) {

               return manufacturer.categories.includes(
               category
               );

    });


            // LOCATION
            const matchesLocation =
                selectedLocation === "all" ||
                manufacturer.location
                    .toLowerCase()
                    .includes(selectedLocation);


            // MOQ
            const matchesMoq =
                selectedMoq === "all" ||
                manufacturer.moq <= Number(selectedMoq);


            // VERIFIED
            const matchesVerified =
                !onlyVerified ||
                manufacturer.verified === true;


            return (
                matchesSearch &&
                matchesCategory &&
                matchesLocation &&
                matchesMoq &&
                matchesVerified
            );

        });


    displayManufacturers(filteredManufacturers);
}


// ===============================
// SEARCH BUTTON
// ===============================

searchButton.addEventListener("click", function() {

    filterManufacturers();

});

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        filterManufacturers();

    }

});

categoryFilters.forEach(function(filter) {

    filter.addEventListener("change", function() {

        filterManufacturers();

    });

});


locationFilter.addEventListener("change", function() {

    filterManufacturers();

});


moqFilter.addEventListener("change", function() {

    filterManufacturers();

});


verifiedFilter.addEventListener("change", function() {

    filterManufacturers();

});

resetFilters.addEventListener("click", function() {

    searchInput.value = "";

    categoryFilters.forEach(function(filter) {

        filter.checked = false;

    });

    locationFilter.value = "all";

    moqFilter.value = "all";

    verifiedFilter.checked = false;

    filterManufacturers();

});
manufacturerList.addEventListener("click", function(event) {

    const button = event.target.closest(".view-manufacturer");

    if (!button) {
        return;
    }

    const manufacturerId = button.dataset.id;

    window.location.href =
        `manufacturer.html?id=${manufacturerId}`;

});
