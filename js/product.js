/* =========================
   GET PRODUCT ID
========================= */

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const productId =
    Number(
        urlParams.get("id")
    );


/* =========================
   GET PRODUCTS
========================= */

const products =
    JSON.parse(
        localStorage.getItem("manufaProducts")
    ) || [];


/* =========================
   FIND PRODUCT
========================= */

const product =
    products.find(
        function(item) {

            return (
                item.id === productId
            );

        }
    );


/* =========================
   CHECK PRODUCT
========================= */

if (!product) {

    alert(
        "Product could not be found."
    );

    window.location.href =
        "marketplace.html";

}


/* =========================
   PRODUCT ELEMENTS
========================= */

const productImage =
    document.querySelector(
        "#product-image"
    );

const productName =
    document.querySelector(
        "#product-name"
    );

const productCategory =
    document.querySelector(
        "#product-category"
    );

const productDescription =
    document.querySelector(
        "#product-description"
    );

const productMoq =
    document.querySelector(
        "#product-moq"
    );

const productPrice =
    document.querySelector(
        "#product-price"
    );

const productProduction =
    document.querySelector(
        "#product-production"
    );

const manufacturerName =
    document.querySelector(
        "#manufacturer-name"
    );

const manufacturerLocation =
    document.querySelector(
        "#manufacturer-location"
    );

const fullDescription =
    document.querySelector(
        "#full-description"
    );

const manufacturerLink =
    document.querySelector(
        "#manufacturer-link"
    );


/* =========================
   GALLERY ELEMENTS
========================= */

const previousButton =
    document.querySelector(
        "#gallery-prev"
    );

const nextButton =
    document.querySelector(
        "#gallery-next"
    );

const thumbnailsContainer =
    document.querySelector(
        "#product-thumbnails"
    );


/* =========================
   PRODUCT IMAGES
========================= */

/*
   New products have:
   product.images

   Older products only have:
   product.image
*/

const productImages =
    product.images &&
    product.images.length
        ? product.images
        : [product.image];


let currentImageIndex = 0;


/* =========================
   SHOW IMAGE
========================= */

function showImage(index) {

    if (!productImages.length) {
        return;
    }


    currentImageIndex =
        index;


    productImage.src =
        productImages[currentImageIndex];


    productImage.alt =
        `${product.name} image ${
            currentImageIndex + 1
        }`;


    updateThumbnails();

}


/* =========================
   UPDATE THUMBNAILS
========================= */

function updateThumbnails() {

    const thumbnails =
        document.querySelectorAll(
            ".product-thumbnail"
        );


    thumbnails.forEach(
        function(thumbnail, index) {

            if (
                index ===
                currentImageIndex
            ) {

                thumbnail.classList.add(
                    "active"
                );

            } else {

                thumbnail.classList.remove(
                    "active"
                );

            }

        }
    );

}


/* =========================
   CREATE THUMBNAILS
========================= */

if (thumbnailsContainer) {

    thumbnailsContainer.innerHTML = "";


    productImages.forEach(
        function(image, index) {

            const thumbnail =
                document.createElement(
                    "button"
                );


            thumbnail.type =
                "button";


            thumbnail.className =
                "product-thumbnail";


            thumbnail.innerHTML = `
                <img
                    src="${image}"
                    alt="${product.name} image ${index + 1}"
                >
            `;


            thumbnail.addEventListener(
                "click",
                function() {

                    showImage(index);

                }
            );


            thumbnailsContainer.appendChild(
                thumbnail
            );

        }
    );

}


/* =========================
   PREVIOUS IMAGE
========================= */

if (previousButton) {

    previousButton.addEventListener(
        "click",
        function() {

            let newIndex =
                currentImageIndex - 1;


            if (newIndex < 0) {

                newIndex =
                    productImages.length - 1;

            }


            showImage(newIndex);

        }
    );

}


/* =========================
   NEXT IMAGE
========================= */

if (nextButton) {

    nextButton.addEventListener(
        "click",
        function() {

            let newIndex =
                currentImageIndex + 1;


            if (
                newIndex >=
                productImages.length
            ) {

                newIndex = 0;

            }


            showImage(newIndex);

        }
    );

}


/* =========================
   DISPLAY PRODUCT
========================= */

if (product) {

    productName.textContent =
        product.name;


    productCategory.textContent =
        product.category;


    productDescription.textContent =
        product.description;


    productMoq.textContent =
        `${product.moq} pieces`;


    productPrice.textContent =
        `₦${product.price.toLocaleString()}`;


    productProduction.textContent =
        product.productionType;


    manufacturerName.textContent =
        product.manufacturerName;


    fullDescription.textContent =
        product.description;


    /* =========================
       FIND MANUFACTURER
    ========================= */

    const manufacturerProfiles =
        JSON.parse(
            localStorage.getItem(
                "manufaManufacturerProfiles"
            )
        ) || [];


    const manufacturer =
        manufacturerProfiles.find(
            function(profile) {

                return (
                    profile.userId ===
                    product.manufacturerId
                );

            }
        );


    if (manufacturer) {

        manufacturerLocation.textContent =
            manufacturer.location;


        manufacturerLink.href =
            `manufacturer.html?id=${manufacturer.userId}`;

    } else {

        manufacturerLocation.textContent =
            "Location not available";

        manufacturerLink.style.display =
            "none";

    }


    /* =========================
       SHOW FIRST IMAGE
    ========================= */

    showImage(0);

}