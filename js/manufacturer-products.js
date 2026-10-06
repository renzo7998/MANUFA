const currentUser =
    JSON.parse(
        localStorage.getItem("manufaCurrentUser")
    );

if (!currentUser) {
    window.location.href = "login.html";
}


/* =========================
   FORM
========================= */

const productForm =
    document.querySelector("#product-form");

const productNameInput =
    document.querySelector("#product-name");

const categoryInput =
    document.querySelector("#category");

const descriptionInput =
    document.querySelector("#description");

const imageInput =
    document.querySelector("#product-image");

const moqInput =
    document.querySelector("#moq");

const priceInput =
    document.querySelector("#price");

const productionTypeInput =
    document.querySelector("#production-type");


/* =========================
   PRODUCTS
========================= */

let products =
    JSON.parse(
        localStorage.getItem("manufaProducts")
    ) || [];


/* =========================
   PRODUCT DISPLAY
========================= */

const productsList =
    document.querySelector("#products-list");

const productCount =
    document.querySelector("#product-count");


function displayProducts() {

    const manufacturerProducts =
        products.filter(function(product) {

            return (
                product.manufacturerId ===
                currentUser.id
            );

        });


    /* PRODUCT COUNT */

    if (productCount) {

        productCount.textContent =
            `${manufacturerProducts.length} ${
                manufacturerProducts.length === 1
                    ? "product"
                    : "products"
            }`;

    }


    /* PRODUCTS LIST */

    if (!productsList) {
        return;
    }


    productsList.innerHTML = "";


    /* NO PRODUCTS */

    if (manufacturerProducts.length === 0) {

        productsList.innerHTML = `
            <div class="empty-products">

                <h3>No products yet</h3>

                <p>
                    Add your first product above
                    to showcase your manufacturing services.
                </p>

            </div>
        `;

        return;
    }


    /* DISPLAY PRODUCTS */

    manufacturerProducts.forEach(
        function(product) {

            const productCard =
                document.createElement("div");

            productCard.className =
                "managed-product-card";


            productCard.innerHTML = `

                <div class="managed-product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="managed-product-info">

                    <span class="managed-product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ${product.description}
                    </p>


                    <div class="managed-product-details">

                        <span>
                            MOQ:
                            <strong>
                                ${product.moq}
                            </strong>
                        </span>

                        <span>
                            From:
                            <strong>
                                ₦${product.price.toLocaleString()}
                            </strong>
                        </span>

                    </div>


                    <div class="managed-product-actions">

                        <button
                            type="button"
                            class="delete-product"
                            data-id="${product.id}"
                        >
                            Delete
                        </button>

                    </div>

                </div>

            `;


            productsList.appendChild(
                productCard
            );

        }
    );


    /* =========================
       DELETE BUTTONS
    ========================= */

    const deleteButtons =
        document.querySelectorAll(
            ".delete-product"
        );


    deleteButtons.forEach(
        function(button) {

            button.addEventListener(
                "click",
                function() {

                    const productId =
                        Number(
                            button.dataset.id
                        );


                    const confirmed =
                        confirm(
                            "Are you sure you want to delete this product?"
                        );


                    if (!confirmed) {
                        return;
                    }


                    products =
                        products.filter(
                            function(product) {

                                return (
                                    product.id !==
                                    productId
                                );

                            }
                        );


                    localStorage.setItem(
                        "manufaProducts",
                        JSON.stringify(products)
                    );


                    displayProducts();

                }
            );

        }
    );

}


/* =========================
   ADD PRODUCT
========================= */

productForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const productName =
            productNameInput.value.trim();

        const category =
            categoryInput.value.trim();

        const description =
            descriptionInput.value.trim();

        const moq =
            moqInput.value.trim();

        const price =
            priceInput.value.trim();

        const productionType =
            productionTypeInput.value.trim();


        const imageFiles =
            imageInput.files;


        /* =========================
           VALIDATION
        ========================= */

        if (
            !productName ||
            !category ||
            !description ||
            !moq ||
            !price ||
            !productionType
        ) {

            alert(
                "Please fill in all fields."
            );

            return;

        }


        if (!imageFiles.length) {

            alert(
                "Please select at least one product image."
            );

            return;

        }


        if (imageFiles.length > 6) {

            alert(
                "You can upload a maximum of 6 images."
            );

            return;

        }


        /* =========================
           CHECK IMAGE SIZE
        ========================= */

        for (
            let i = 0;
            i < imageFiles.length;
            i++
        ) {

            if (
                imageFiles[i].size >
                2 * 1024 * 1024
            ) {

                alert(
                    `"${imageFiles[i].name}" is larger than 2MB.`
                );

                return;

            }

        }


        /* =========================
           CHECK IMAGE TYPE
        ========================= */

        for (
            let i = 0;
            i < imageFiles.length;
            i++
        ) {

            if (
                !imageFiles[i].type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    `"${imageFiles[i].name}" is not a valid image.`
                );

                return;

            }

        }


        /* =========================
           READ ALL IMAGES
        ========================= */

        const imagePromises =
            Array.from(imageFiles).map(
                function(file) {

                    return new Promise(
                        function(resolve, reject) {

                            const reader =
                                new FileReader();


                            reader.onload =
                                function(event) {

                                    resolve(
                                        event.target.result
                                    );

                                };


                            reader.onerror =
                                function() {

                                    reject(
                                        new Error(
                                            "Could not read image."
                                        )
                                    );

                                };


                            reader.readAsDataURL(
                                file
                            );

                        }
                    );

                }
            );


        /* =========================
           SAVE PRODUCT
        ========================= */

        Promise.all(imagePromises)

            .then(
                function(images) {

                    const newProduct = {

                        id:
                            Date.now(),

                        manufacturerId:
                            currentUser.id,

                        manufacturerName:
                            currentUser.name,

                        name:
                            productName,

                        category:
                            category,

                        description:
                            description,

                        /* First image */
                        image:
                            images[0],

                        /* All images */
                        images:
                            images,

                        moq:
                            Number(moq),

                        price:
                            Number(price),

                        productionType:
                            productionType,

                        createdAt:
                            new Date().toISOString()

                    };


                    /* =========================
                       ADD TO PRODUCTS
                    ========================= */

                    products.push(
                        newProduct
                    );


                    localStorage.setItem(
                        "manufaProducts",
                        JSON.stringify(
                            products
                        )
                    );


                    /* =========================
                       RESET FORM
                    ========================= */

                    productForm.reset();


                    /* =========================
                       UPDATE DISPLAY
                    ========================= */

                    displayProducts();


                    alert(
                        "Product added successfully."
                    );

                }
            )

            .catch(
                function(error) {

                    console.error(
                        error
                    );

                    alert(
                        "Something went wrong while uploading the images."
                    );

                }
            );

    }
);


/* =========================
   LOAD PRODUCTS
========================= */

displayProducts();