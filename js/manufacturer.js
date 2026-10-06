/* =========================
   CURRENT USER
========================= */

const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );

if (!currentUser) {

    window.location.href =
        "login.html";

}


/* =========================
   GET MANUFACTURER ID
   FROM URL
========================= */

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const manufacturerId =
    urlParams.get("id");


/* =========================
   SAVED MANUFACTURER PROFILES
========================= */

const manufacturerProfiles =
    JSON.parse(
        localStorage.getItem(
            "manufaManufacturerProfiles"
        )
    ) || [];


/* =========================
   FIND SAVED MANUFACTURER
========================= */

let currentProfile = null;


/*
    If there is an ID in the URL,
    try to find that manufacturer.
*/

if (manufacturerId) {

    currentProfile =
        manufacturerProfiles.find(
            function(profile) {

                return (
                    String(profile.id) ===
                    String(manufacturerId)
                );

            }
        );

}


/*
    If there is no URL ID,
    show the logged-in manufacturer's
    own profile.
*/

if (!manufacturerId) {

    currentProfile =
        manufacturerProfiles.find(
            function(profile) {

                return (
                    profile.userId ===
                    currentUser.id
                );

            }
        );

}


/* =========================
   DEMO MANUFACTURERS
========================= */

const demoManufacturers = [

    {
        id: "apex-apparel",
        name: "Apex Apparel",
        location: "Lagos, Nigeria",
        category: "T-Shirts",
        moq: 50,
        price: 8500,
        rating: 4.8,
        verified: true,
        responseRate: 96,
        years: 8,
        description:
            "Professional clothing manufacturer specializing in premium T-shirts and streetwear production."
    },

    {
        id: "urban-stitch",
        name: "Urban Stitch Factory",
        location: "Lagos, Nigeria",
        category: "Hoodies",
        moq: 100,
        price: 12000,
        rating: 4.6,
        verified: true,
        responseRate: 91,
        years: 6,
        description:
            "Experienced manufacturer specializing in hoodies, sweatshirts and custom streetwear."
    },

    {
        id: "prime-tracksuits",
        name: "Prime Tracksuits",
        location: "Abuja, Nigeria",
        category: "Tracksuits",
        moq: 50,
        price: 15000,
        rating: 4.7,
        verified: false,
        responseRate: 88,
        years: 5,
        description:
            "Tracksuit and sportswear manufacturer serving growing clothing brands."
    },

    {
        id: "guangzhou-fashion",
        name: "Guangzhou Fashion Works",
        location: "Guangzhou, China",
        category: "T-Shirts",
        moq: 100,
        price: 6500,
        rating: 4.9,
        verified: true,
        responseRate: 98,
        years: 12,
        description:
            "Large-scale clothing manufacturer specializing in T-shirts and cut-and-sew production."
    },

    {
        id: "istanbul-garment",
        name: "Istanbul Garment Co.",
        location: "Istanbul, Turkey",
        category: "Jackets",
        moq: 300,
        price: 18000,
        rating: 4.5,
        verified: true,
        responseRate: 94,
        years: 10,
        description:
            "Garment manufacturer specializing in jackets and premium outerwear."
    },

    {
        id: "streetwear-production",
        name: "Streetwear Production Hub",
        location: "Lagos, Nigeria",
        category: "Hoodies",
        moq: 50,
        price: 11000,
        rating: 4.4,
        verified: false,
        responseRate: 84,
        years: 4,
        description:
            "Streetwear-focused manufacturer producing hoodies and custom apparel."
    }

];


/* =========================
   IF NOT A SAVED PROFILE,
   CHECK DEMO MANUFACTURERS
========================= */

if (!currentProfile && manufacturerId) {

    currentProfile =
        demoManufacturers.find(
            function(manufacturer) {

                return (
                    manufacturer.id ===
                    manufacturerId
                );

            }
        );

}


/* =========================
   PROFILE CHECK
========================= */

if (!currentProfile) {

    window.location.href =
        "marketplace.html";

}


/* =========================
   PROFILE ELEMENTS
========================= */

const nameElement =
    document.querySelector(
        "#manufacturer-name"
    );

const profileImageElement =
    document.querySelector(
        "#manufacturer-profile-image"
    );

const locationElement =
    document.querySelector(
        "#manufacturer-location"
    );

const descriptionElement =
    document.querySelector(
        "#manufacturer-description"
    );

const aboutElement =
    document.querySelector(
        "#manufacturer-about"
    );

const yearsElement =
    document.querySelector(
        "#manufacturer-years"
    );

const contactButton =
    document.querySelector(
        "#contact-button"
    );

const moqElement =
    document.querySelector(
        "#manufacturer-moq"
    );

const priceElement =
    document.querySelector(
        "#manufacturer-price"
    );

const responseElement =
    document.querySelector(
        "#manufacturer-response"
    );

const ratingElement =
    document.querySelector(
        "#manufacturer-rating"
    );

const verifiedBadge =
    document.querySelector(
        "#verified-badge"
    );


/* =========================
   DISPLAY NAME
========================= */

if (nameElement) {

    nameElement.textContent =
        currentProfile.name;

}


/* =========================
   DISPLAY PROFILE IMAGE
========================= */

if (
    profileImageElement &&
    currentProfile.profileImage
) {

    profileImageElement.src =
        currentProfile.profileImage;

}


/* =========================
   DISPLAY LOCATION
========================= */

if (locationElement) {

    locationElement.textContent =
        `📍 ${
            currentProfile.location ||
            `${currentProfile.city}, ${currentProfile.country}`
        }`;

}


/* =========================
   DISPLAY DESCRIPTION
========================= */

if (descriptionElement) {

    descriptionElement.textContent =
        currentProfile.description ||
        "Professional clothing manufacturer.";

}


/* =========================
   DISPLAY ABOUT
========================= */

if (aboutElement) {

    aboutElement.textContent =
        currentProfile.description ||
        "Professional clothing manufacturer.";

}


/* =========================
   DISPLAY EXPERIENCE
========================= */

if (yearsElement) {

    yearsElement.textContent =
        currentProfile.years
            ? `${currentProfile.years} years`
            : "Not specified";

}


/* =========================
   DISPLAY RATING
========================= */

if (ratingElement) {

    ratingElement.textContent =
        currentProfile.rating ||
        "0";

}


/* =========================
   VERIFIED BADGE
========================= */

if (verifiedBadge) {

    if (currentProfile.verified) {

        verifiedBadge.style.display =
            "inline-block";

    } else {

        verifiedBadge.style.display =
            "none";

    }

}


/* =========================
   MOQ
========================= */

if (moqElement) {

    if (currentProfile.moq) {

        moqElement.textContent =
            `${currentProfile.moq} pieces`;

    } else {

        moqElement.textContent =
            "Not specified";

    }

}


/* =========================
   PRICE
========================= */

if (priceElement) {

    if (currentProfile.price) {

        priceElement.textContent =
            `₦${Number(
                currentProfile.price
            ).toLocaleString()}`;

    } else {

        priceElement.textContent =
            "Contact for price";

    }

}


/* =========================
   RESPONSE RATE
========================= */

if (responseElement) {

    if (currentProfile.responseRate) {

        responseElement.textContent =
            `${currentProfile.responseRate}%`;

    } else {

        responseElement.textContent =
            "New";

    }

}


/* =========================
   SPECIALTIES
========================= */

const specialtyList =
    document.querySelector(
        "#specialty-list"
    );


if (specialtyList) {

    specialtyList.innerHTML = "";


    const specialty =
        document.createElement(
            "span"
        );


    specialty.textContent =
        currentProfile.category ||
        "Clothing Manufacturing";


    specialtyList.appendChild(
        specialty
    );

}


/* =========================
   PRODUCTS
========================= */

const productGrid =
    document.querySelector(
        "#product-grid"
    );

const productCount =
    document.querySelector(
        "#product-count"
    );


/* GET SAVED PRODUCTS */

const allProducts =
    JSON.parse(
        localStorage.getItem(
            "manufaProducts"
        )
    ) || [];


/*
    Only saved MANUFA profiles
    have userId.

    Demo manufacturers do not
    have userId yet.
*/

let manufacturerProducts = [];


if (currentProfile.userId) {

    manufacturerProducts =
        allProducts.filter(
            function(product) {

                return (
                    product.manufacturerId ===
                    currentProfile.userId
                );

            }
        );

}


/* =========================
   PRODUCT COUNT
========================= */

if (productCount) {

    productCount.textContent =
        `${manufacturerProducts.length} ${
            manufacturerProducts.length === 1
                ? "product"
                : "products"
        }`;

}


/* =========================
   DISPLAY PRODUCTS
========================= */

if (productGrid) {

    productGrid.innerHTML = "";


    if (
        manufacturerProducts.length ===
        0
    ) {

        productGrid.innerHTML = `

            <div class="empty-products">

                <p>
                    No products added yet.
                </p>

            </div>

        `;

    }


    manufacturerProducts.forEach(
        function(product) {

            const productCard =
                document.createElement(
                    "div"
                );


            productCard.className =
                "product-card";


            productCard.style.cursor =
                "pointer";


            productCard.addEventListener(
                "click",
                function() {

                    window.location.href =
                        `product.html?id=${product.id}`;

                }
            );


            productCard.innerHTML = `

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="product-content">

                    <span class="product-category">
                        ${product.category}
                    </span>


                    <h3>
                        ${product.name}
                    </h3>


                    <p>
                        ${product.description}
                    </p>


                    <div class="product-details">

                        <div>

                            <span>
                                MOQ
                            </span>

                            <strong>
                                ${product.moq} pieces
                            </strong>

                        </div>


                        <div>

                            <span>
                                Starting Price
                            </span>

                            <strong>
                                ₦${Number(
                                    product.price
                                ).toLocaleString()}
                            </strong>

                        </div>

                    </div>


                    <div class="production-type">

                        ${product.productionType}

                    </div>

                </div>

            `;


            productGrid.appendChild(
                productCard
            );

        }
    );

}


/* =========================
   CONTACT BUTTON
========================= */

if (contactButton) {

    /*
        ONLY BRANDS CAN CONTACT
        MANUFACTURERS
    */

    if (
        currentUser.accountType ===
        "brand"
    ) {

        contactButton.style.display =
            "block";


        contactButton.addEventListener(
            "click",
            function() {

                window.location.href =
                    `contact.html?manufacturerId=${
                        currentProfile.userId ||
                        currentProfile.id
                    }`;

            }
        );


    } else {

        /*
            MANUFACTURERS DO NOT
            NEED TO CONTACT
            THEMSELVES
        */

        contactButton.style.display =
            "none";

    }

}