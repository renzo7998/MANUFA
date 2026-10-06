const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );

if (!currentUser) {
    window.location.href = "login.html";
}


const savedList =
    document.querySelector("#saved-list");


const savedManufacturers =
    JSON.parse(
        localStorage.getItem("manufaSavedManufacturers")
    ) || [];


function displaySavedManufacturers() {

    savedList.innerHTML = "";


    if (savedManufacturers.length === 0) {

        savedList.innerHTML = `

            <div class="empty-state">

                <h3>
                    No saved manufacturers yet
                </h3>

                <p>
                    Save manufacturers from the marketplace
                    and they will appear here.
                </p>

                <a
                    href="marketplace.html"
                    class="find-button"
                >
                    Browse Manufacturers
                </a>

            </div>

        `;

        return;
    }


    savedManufacturers.forEach(
        function(manufacturer) {

            const card =
                document.createElement("div");

            card.classList.add("saved-card");


            card.innerHTML = `

                <h3>
                    ${manufacturer.name}
                </h3>

                <p class="saved-location">
                    ${manufacturer.location}
                </p>


                <div class="saved-info">

                    <div>

                        <span>
                            MOQ
                        </span>

                        <strong>
                            ${manufacturer.moq}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Starting Price
                        </span>

                        <strong>
                            ₦${manufacturer.price.toLocaleString()}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Rating
                        </span>

                        <strong>
                            ⭐ ${manufacturer.rating}
                        </strong>

                    </div>

                </div>


                <div class="saved-actions">

                    <a
                        href="manufacturer.html?id=${manufacturer.id}"
                        class="view-button"
                    >
                        View Manufacturer
                    </a>


                    <button
                        class="remove-button"
                        data-id="${manufacturer.id}"
                    >
                        Remove
                    </button>

                </div>

            `;


            savedList.appendChild(card);

        }
    );
}


displaySavedManufacturers();