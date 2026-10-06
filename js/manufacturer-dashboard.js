const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );

if (!currentUser) {
    window.location.href = "login.html";
}
const currentManufacturerName =
    document.querySelector(
        "#current-manufacturer-name"
    );

if (currentManufacturerName) {
    currentManufacturerName.textContent =
        currentUser.name;
}

// GET REQUESTS FROM LOCAL STORAGE

const requests =
    JSON.parse(
        localStorage.getItem("manufaRequests")
    ) || [];
const products =
    JSON.parse(
        localStorage.getItem("manufaProducts")
    ) || [];
const productCount =
    document.querySelector("#product-count");

const manufacturerProducts =
    products.filter(function(product) {

        return (
            product.manufacturerId ===
            currentUser.id
        );

    });

if (productCount) {

    productCount.textContent =
        manufacturerProducts.length;

}

// MANUFACTURER

const currentManufacturer =
    currentUser.name;


// SELECT ELEMENTS

const requestList =
    document.querySelector("#request-list");

const newRequestCount =
    document.querySelector("#new-request-count");

const activeRequestCount =
    document.querySelector("#active-request-count");



// FIND REQUESTS FOR THIS MANUFACTURER

const manufacturerRequests =
    requests.filter(function(request) {

        return request.manufacturer ===
            currentManufacturer;

    });



// COUNT NEW REQUESTS

const newRequests =
    manufacturerRequests.filter(function(request) {

        return request.status === "Pending";

    });



// COUNT ACTIVE REQUESTS

const activeRequests =
    manufacturerRequests.filter(function(request) {

        return (
            request.status === "Pending" ||
            request.status === "In Review"
        );

    });



// UPDATE DASHBOARD NUMBERS

newRequestCount.textContent =
    newRequests.length;

activeRequestCount.textContent =
    activeRequests.length;



// CLEAR REQUEST LIST

requestList.innerHTML = "";



// NO REQUESTS

if (manufacturerRequests.length === 0) {

    requestList.innerHTML = `

        <div class="request-card">

            <div class="request-info">

                <h3>
                    No manufacturing requests yet
                </h3>

                <p>
                    Requests from brands will appear here.
                </p>

            </div>

        </div>

    `;

}



// DISPLAY REQUESTS

manufacturerRequests.forEach(function(request) {

    const requestCard =
        document.createElement("div");

    requestCard.classList.add(
        "request-card"
    );


    requestCard.innerHTML = `

        <div class="request-info">

            <h3>
                ${request.brand}
            </h3>

            <p>
                ${request.product}
            </p>

            <span>
                ${request.quantity} pieces
            </span>

        </div>


      <div>

    <div class="request-status">

        ${request.status}

    </div>

      <a
        href="request-details.html?id=${request.id}"
        class="view-request"
      >
        View Request →
     </a>

     </div>

    `;


    requestList.appendChild(
        requestCard
    );

});