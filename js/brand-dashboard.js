const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );

if (!currentUser) {
    window.location.href = "login.html";
}


/* =========================
   LOAD BRAND PROFILE
========================= */

const brandProfiles =
    JSON.parse(
        localStorage.getItem("manufaBrandProfiles")
    ) || [];

const brandProfile =
    brandProfiles.find(function(profile) {
        return profile.userId === currentUser.id;
    });


/* =========================
   BRAND NAME
========================= */

const currentUserName =
    document.querySelector("#current-user-name");

if (currentUserName) {

    if (brandProfile && brandProfile.brandName) {

        currentUserName.textContent =
            brandProfile.brandName;

    } else {

        currentUserName.textContent =
            currentUser.name;

    }
}


/* =========================
   LOAD REQUESTS
========================= */

const allRequests =
    JSON.parse(
        localStorage.getItem("manufaRequests")
    ) || [];


/*
    Only show requests created
    by the currently logged-in brand.
*/

const brandRequests =
    allRequests.filter(function(request) {

        return (
            request.brandUserId === currentUser.id
        );

    });


/* =========================
   LOAD SAVED MANUFACTURERS
========================= */

const savedManufacturers =
    JSON.parse(
        localStorage.getItem(
            "manufaSavedManufacturers"
        )
    ) || [];


/* =========================
   DASHBOARD DATA
========================= */

const brandData = {

    requests:
        brandRequests,

    messages:
        5,

    savedManufacturers:
        savedManufacturers.length

};


/* =========================
   DASHBOARD STATS
========================= */

const requestCards =
    document.querySelector(".request-list");

const dashboardCards =
    document.querySelectorAll(
        ".dashboard-card strong"
    );


if (dashboardCards.length >= 3) {

    dashboardCards[0].textContent =
        brandData.requests.length;

    dashboardCards[1].textContent =
        brandData.messages;

    dashboardCards[2].textContent =
        brandData.savedManufacturers;

}


/* =========================
   REQUEST LIST
========================= */

if (requestCards) {

    requestCards.innerHTML = "";


    /* NO REQUESTS */

    if (brandData.requests.length === 0) {

        requestCards.innerHTML = `

            <div class="request-card">

                <div>

                    <h3>
                        No manufacturing requests yet
                    </h3>

                    <p>
                        Find a manufacturer and send
                        your first production request.
                    </p>

                </div>

            </div>

        `;

    }


    /* SHOW REQUESTS */

    else {

        brandData.requests.forEach(
            function(request) {

                const requestCard =
                    document.createElement("div");

                requestCard.classList.add(
                    "request-card"
                );


                requestCard.innerHTML = `

                    <div>

                        <h3>
                            ${request.manufacturer}
                        </h3>

                        <p>
                            ${request.product}
                        </p>

                        <span>
                            ${request.quantity} pieces
                        </span>

                    </div>


                    <div>

                        <div
                            class="request-status status-${request.status.toLowerCase().replace(/\s+/g, "-")}"
                        >
                            ${request.status}
                        </div>


                        <p class="request-date">
                            ${request.date || ""}
                        </p>

                    </div>

                `;


                requestCards.appendChild(
                    requestCard
                );

            }
        );

    }

}