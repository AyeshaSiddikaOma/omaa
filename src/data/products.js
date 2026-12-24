import product1Green2 from "../assets/products_Images/product1_green_2.jpg";
import product1Green3 from "../assets/products_Images/product1_green_3.jpg";
import product1Green4 from "../assets/products_Images/product1_green_4.jpg";

import product1Yellow1 from "../assets/products_Images/product1_yellow_1.jpg";
import product1Yellow2 from "../assets/products_Images/product1_yellow_2.jpg";
import product1Yellow3 from "../assets/products_Images/product1_yellow_3.jpg";
import product1Yellow4 from "../assets/products_Images/product1_yellow_4.jpg";

import product1Red1 from "../assets/products_Images/product1_red_1.jpg";
import product1Red2 from "../assets/products_Images/product1_red_2.jpg";
import product1Red3 from "../assets/products_Images/product1_red_3.jpg";
import product1Red4 from "../assets/products_Images/product1_red_4.jpg";

import product1White1 from "../assets/products_Images/product1_white_1.jpg";
import product1White2 from "../assets/products_Images/product1_white_2.jpg";
import product1White3 from "../assets/products_Images/product1_white_3.jpg";
import product1White4 from "../assets/products_Images/product1_white_4.jpg";

import product1Maroon1 from "../assets/products_Images/product1_maroon_1.jpg";
import product1Maroon2 from "../assets/products_Images/product1_maroon_2.jpg";
import product1Maroon3 from "../assets/products_Images/product1_maroon_3.jpg";
import product1Maroon4 from "../assets/products_Images/product1_maroon_4.jpg";

import product2Blue1 from "../assets/products_Images/product2_blue_1.jpg";
import product2Blue2 from "../assets/products_Images/product2_blue_2.jpg";
import product2Blue3 from "../assets/products_Images/product2_blue_3.jpg";
import product2Blue4 from "../assets/products_Images/product2_blue_4.jpg";

import product3Grey1 from "../assets/products_Images/product3_grey_1.jpg";
import product4Green1 from "../assets/products_Images/product4_green_1.jpg";
import product5Black1 from "../assets/products_Images/product5_black_1.jpg";
import product6Brown1 from "../assets/products_Images/product6_brown_1.jpg";
import product7Blue1 from "../assets/products_Images/product7_blue_1.jpg";
import product8Green1 from "../assets/products_Images/product8_green_1.jpg";

const products = [
    {
        id: 1,
        title: "Men Casual Round Neck T-Shirt",
        price: 100,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Green",
                mainImage: product1Green2,
                thumbnails: [product1Green2, product1Green3, product1Green4],
                sizes: ["S", "M", "L", "XL", "XXL"]
            },
            {
                name: "Yellow",
                mainImage: product1Yellow1,
                thumbnails: [product1Yellow2, product1Yellow3, product1Yellow4],
                sizes: ["S", "M", "L", "XL", "XXL"]
            },
            {
                name: "Red",
                mainImage: product1Red1,
                thumbnails: [product1Red2, product1Red3, product1Red4],
                sizes: ["S", "M", "L", "XL", "XXL"]
            },
            {
                name: "White",
                mainImage: product1White1,
                thumbnails: [product1White2, product1White3, product1White4],
                sizes: ["S", "L"]
            },
            {
                name: "Maroon",
                mainImage: product1Maroon1,
                thumbnails: [product1Maroon2, product1Maroon3, product1Maroon4],
                sizes: ["M", "L", "XL"]
            }
        ]
    },
    {
        id: 2,
        title: "Men Slim Fit Turtleneck Sweater",
        price: 50,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Blue",
                mainImage: product2Blue1,
                thumbnails: [product2Blue2, product2Blue3, product2Blue4],
                sizes: ["M", "L", "XL"]
            }
        ]
    },
    {
        id: 3,
        title: "Men Striped Polo Shirt",
        price: "$20",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Grey",
                mainImage: product3Grey1,
                thumbnails: [],
                sizes: ["S", "M", "L", "XL", "XXL"]
            }
        ]
    },
    {
        id: 4,
        title: "Men Casual Long Sleeve Polo",
        price: 125,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Green",
                mainImage: product4Green1,
                thumbnails: [],
                sizes: ["S", "M", "L", "XL", "XXL"]
            }
        ]
    },
    {
        id: 5,
        title: "Men Western Style Denim Shirt",
        price: 147,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Black",
                mainImage: product5Black1,
                thumbnails: [],
                sizes: ["S", "M", "L", "XL", "XXL"]
            }
        ]
    },
    {
        id: 6,
        title: "Men Casual USA Print Tee",
        price: 80,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Brown",
                mainImage: product6Brown1,
                thumbnails: [],
                sizes: ["S", "M", "L", "XL", "XXL"]
            }
        ]
    },
    {
        id: 7,
        title: "Men Casual Short Sleeve Polo",
        price: 62,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Blue",
                mainImage: product7Blue1,
                thumbnails: [],
                sizes: ["S", "M", "L", "XL", "XXL"]
            }
        ]
    },
    {
        id: 8,
        title: "Men Summer Leaf Pattern T-Shirt",
        price: 70,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam laborum aut explicabo molestias voluptas, eum nulla doloremque laboriosam. Accusantium omnis illum nulla architecto doloribus.",
        colors: [
            {
                name: "Green",
                mainImage: product8Green1,
                thumbnails: [],
                sizes: ["S", "M", "L", "XL", "XXL"]
            }
        ]
    }
];

export default products;
