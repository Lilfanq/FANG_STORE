import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import RecentlyViewed from '../../components/RecentlyViewed'
import { useRouter } from 'next/router'
import { useCurrency } from '../../context/CurrencyContext'
import { useCart } from '../../context/CartContext'

const productDatabase = {
  'womens-9-tee': {
    title: 'Womens 9 Tee',
    brand: 'FANG',
    price: '$ 225',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_4.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/0020_9CS26_WL01_2370.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/LOOK_37.webp'
    ],
    colors: ['White', 'Black', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens 9 Tee is crafted in the USA from 100% cotton light-weight jersey. Hand-printed graphics reference heritage athletic branding from the past. Designed in a relaxed women\'s fit, the tee is detailed with a rib knit crewneck. The piece is finished with the iconic fear of God four-stitch label at the back collar.',
    details: ['• 100% COTTON LIGHT AMERICAN JERSEY', '• HAND PRINTED GRAPHICS', '• RIBBED KNIT COLLAR', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS 9 TEE',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['16', '17', '18', '19', '20', '21'] },
        { label: 'LENGTH', values: ['27', '28', '29', '30', '31', '32'] }
      ]
    }
  },
  'womens-relaxed-lapelless-jacket': {
    title: 'Womens Relaxed Lapelless Jacket',
    brand: 'FANG',
    price: '$ 595',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/FG9W42-9917BTW_DENIM_RELAXED_LAPELLESS_JACKET-WHITE_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/FG9W42-9917BTW_DENIM_RELAXED_LAPELLESS_JACKET-WHITE_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/FG9W42-9917BTW_DENIM_RELAXED_LAPELLESS_JACKET-WHITE_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/FG9W42-9917BTW_DENIM_RELAXED_LAPELLESS_JACKET-WHITE_5.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/0000_9CS26_WKL01_2609_028dfb63-f987-459c-b280-14fb0e9967e0.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/0001_9CS26_WKL01_2629_5f265048-8c1b-4cd7-8b70-d54a49b9f158.webp'
    ],
    colors: ['White', 'Black', 'Khaki'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Relaxed Lapelless Jacket is crafted from premium cotton twill with a structured yet relaxed silhouette. Designed with a minimalist lapelless front for a modern aesthetic. Features multiple utility pockets and finished with the iconic FANG label. Perfect for layering or wearing as a statement piece.',
    details: ['• 100% COTTON TWILL', '• RELAXED FIT', '• LAPELLESS COLLAR', '• UTILITY POCKETS', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS RELAXED LAPELLESS JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['25', '26', '27', '28', '29', '30'] }
      ]
    }
  },
  'womens-utility-pant': {
    title: 'Womens Utility Pant',
    brand: 'FANG',
    price: '$ 425',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_4.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/0000_9CS26_WKL01_2609_22e94bfb-c977-4c0c-a408-b18401d47e3d.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/0001_9CS26_WKL01_2629_2522006a-7002-452c-b4ca-7d79dd31d217.webp'
    ],
    colors: ['White', 'Black', 'Khaki'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Utility Pant is designed with functional style in mind. Crafted from durable cotton twill with multiple cargo pockets and a relaxed fit. Features reinforced seams and an adjustable waistband for comfort. A versatile essential piece perfect for any collection.',
    details: ['• 100% COTTON TWILL', '• UTILITY POCKETS', '• RELAXED FIT', '• ADJUSTABLE WAISTBAND', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS UTILITY PANT',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'WAIST', values: ['24', '26', '28', '30', '32', '34'] },
        { label: 'INSEAM', values: ['30', '31', '32', '33', '34', '35'] }
      ]
    }
  },
  'womens-leather-collarless-jacket': {
    title: 'Womens Leather Collarless Jacket',
    brand: 'FANG',
    price: '$ 1,250',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_1_57ad0307-26b0-4b16-a8a1-2a7055bdfa.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_4.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/0009_9CS26_WKL03_3980.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/0011_9CS26_WKL03_4050.webp'
    ],
    colors: ['Dark Brown', 'Black', 'Tan'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Leather Collarless Jacket is an iconic piece crafted from premium full-grain leather. Featuring a minimalist collarless design, it embodies sophisticated simplicity. The structured silhouette with clean lines makes it a perfect statement piece for any wardrobe. Finished with the FANG label for authenticity.',
    details: ['• FULL-GRAIN LEATHER', '• COLLARLESS DESIGN', '• STRUCTURED FIT', '• INTERIOR POCKETS', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS LEATHER COLLARLESS JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['17', '18', '19', '20', '21', '22'] },
        { label: 'LENGTH', values: ['24', '25', '26', '27', '28', '29'] }
      ]
    }
  },
  'womens-crinkle-viscose-track-jacket': {
    title: 'Womens Crinkle Viscose Track Jacket',
    brand: 'FANG',
    price: '$ 385',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/FG9W64-651TCV_TRACKING_JACKET-DARK_BROWN_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/FG9W64-651TCV_TRACKING_JACKET-DARK_BROWN_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/FG9W64-651TCV_TRACKING_JACKET-DARK_BROWN_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/FG9W64-651TCV_TRACKING_JACKET-DARK_BROWN_4.jpg',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/0053_9CS26_WL25_4324.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/LOOK_14_13333477-373d-4647-a600-519ca008fcc8.webp'
    ],
    colors: ['Dark Brown', 'Black', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Crinkle Viscose Track Jacket combines comfort and style with its lightweight crinkle viscose fabric. Designed with a relaxed fit and modern track-inspired silhouette. Perfect for layering or as a standalone piece. Finished with the FANG label for authenticity.',
    details: ['• 100% CRINKLE VISCOSE', '• TRACK-INSPIRED DESIGN', '• RELAXED FIT', '• LIGHTWEIGHT', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS CRINKLE VISCOSE TRACK JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['26', '27', '28', '29', '30', '31'] }
      ]
    }
  },
  'womens-flannel-relaxed-shirt': {
    title: 'Womens Flannel Relaxed Shirt',
    brand: 'FANG',
    price: '$ 295',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_4.jpg',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/0027_9CS26_WL07_B_3832.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/0061_9CS26_WL31_4816.webp'
    ],
    colors: ['Grey Clay', 'Black', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Flannel Relaxed Shirt is a classic essential crafted from premium flannel fabric. Featuring a relaxed fit with a traditional button-up front and collared design. Perfect for layering or wearing on its own. Finished with the FANG label for authenticity.',
    details: ['• 100% COTTON FLANNEL', '• BUTTON-UP FRONT', '• COLLARED DESIGN', '• RELAXED FIT', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS FLANNEL RELAXED SHIRT',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['27', '28', '29', '30', '31', '32'] }
      ]
    }
  },
  'womens-leather-track-jacket': {
    title: 'Womens Leather Track Jacket',
    brand: 'FANG',
    price: '$ 875',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_1_d0825ecd-006c-4eee-b5a5-1312724af66d.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_2_0c02072b-82d5-403c-939c-64522d09a1f2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_3_50f632c1-2417-412d-b383-d7bf86d74254.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_4_26585002-497f-4d90-b270-57a7fbfdd868.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/0039_9CS26_WL15_1736.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/0040_9CS26_WL15_1766.webp'
    ],
    colors: ['Maroon', 'Black', 'Tan'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Leather Track Jacket combines luxury with athletic-inspired design. Crafted from premium full-grain leather with a modern track-style silhouette. Features a relaxed fit with sleek detailing. Perfect for making a bold statement. Finished with the FANG label for authenticity.',
    details: ['• FULL-GRAIN LEATHER', '• TRACK-INSPIRED DESIGN', '• RELAXED FIT', '• PREMIUM QUALITY', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS LEATHER TRACK JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['26', '27', '28', '29', '30', '31'] }
      ]
    }
  },
  'womens-suede-ballerina': {
    title: 'Womens Suede Ballerina',
    brand: 'FANG',
    price: '$ 425',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_3.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_4.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_6.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/LOOK_11_172fd7fe-8b1b-46ae-ae7b-fc7d6e22a107.webp'
    ],
    colors: ['Dark Brown', 'Black', 'Tan'],
    sizes: ['4', '5', '6', '7', '8', '9', '10', '11'],
    description: 'The Womens Suede Ballerina is a luxurious footwear essential crafted from premium suede. Featuring a classic ballerina silhouette with a comfortable fit. Perfect for everyday wear or special occasions. Finished with the FANG label for authenticity and quality.',
    details: ['• PREMIUM SUEDE', '• BALLERINA DESIGN', '• COMFORTABLE FIT', '• LEATHER SOLE', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS SUEDE BALLERINA',
      measurements: [
        { label: 'SIZE', values: ['4', '5', '6', '7', '8', '9', '10', '11'] },
        { label: 'LENGTH (inches)', values: ['8.75', '9', '9.25', '9.5', '9.75', '10', '10.25', '10.5'] }
      ]
    }
  },
  'womens-superfine-wool-boat-neck-tee': {
    title: 'Womens Superfine Wool Boat Neck Tee',
    brand: 'FANG',
    price: '$ 285',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_3.jpg',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_4.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_2.webp'
    ],
    colors: ['Off Black', 'White', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Superfine Wool Boat Neck Tee is a timeless essential crafted from premium superfine merino wool. Featuring a sophisticated boat neck design that drapes elegantly. Perfect for layering or wearing on its own. Finished with the FANG label for authenticity.',
    details: ['• 100% SUPERFINE MERINO WOOL', '• BOAT NECK DESIGN', '• REFINED FIT', '• BREATHABLE', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS SUPERFINE WOOL BOAT NECK TEE',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['16', '17', '18', '19', '20', '21'] },
        { label: 'LENGTH', values: ['26', '27', '28', '29', '30', '31'] }
      ]
    }
  },
  'womens-sunfaded-classic-half-raglan-fleece-hoodie': {
    title: 'Womens Sunfaded Classic Half Raglan Fleece Hoodie',
    brand: 'FANG',
    price: '$ 345',
    images: [
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_1.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_2.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_3.jpg',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_4.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/0038_9CS26_WL14_1562.webp',
      '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_1.webp'
    ],
    colors: ['Black', 'Cream', 'Heather Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Womens Sunfaded Classic Half Raglan Fleece Hoodie combines comfort and style with its premium fleece fabric. Featuring a classic half raglan sleeve design and kangaroo pocket. Perfect for layering or wearing on its own. Finished with the FANG label for authenticity.',
    details: ['• 100% COTTON FLEECE', '• HALF RAGLAN SLEEVES', '• KANGAROO POCKET', '• DRAWSTRING HOOD', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'WOMENS SUNFADED CLASSIC HALF RAGLAN FLEECE HOODIE',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['27', '28', '29', '30', '31', '32'] }
      ]
    }
  },
  'mens-zip-up-sweater': {
    title: 'Mens Zip-Up Sweater Long Sleeve',
    brand: 'FANG',
    price: '$ 395',
    images: [
      '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_1.webp',
      '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_2.webp',
      '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_3.webp',
      '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_4.webp',
      '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/0191_9CS26_L53_1659.webp',
      '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/0192_9CS26_L53_1694.webp'
    ],
    colors: ['Cream', 'Black', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Mens Zip-Up Sweater Long Sleeve is crafted from premium merino blend yarn with a contemporary aesthetic. Features a full-length zip with branded zipper and ribbed knit details at cuffs and hem. Perfect for layering or wearing as a statement piece. Finished with the iconic FANG label.',
    details: ['• 70% MERINO WOOL, 30% NYLON', '• LONG SLEEVES', '• FULL ZIP CLOSURE', '• RIBBED KNIT CUFFS & HEM', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'MENS ZIP-UP SWEATER LONG SLEEVE',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['17', '18', '19', '20', '21', '22'] },
        { label: 'LENGTH', values: ['27', '28', '29', '30', '31', '32'] }
      ]
    }
  },
  'mens-vacation-sweatshort': {
    title: 'Vacation Sweatshort',
    brand: 'FANG',
    price: '$ 195',
    images: [
      '/Featured/COLLECTION/MenSwear/Vacation Sweatshort/FG9M15-9924HPF_VACATION_SHORT-BLACK_1.webp',
      '/Featured/COLLECTION/MenSwear/Vacation Sweatshort/FG9M15-9924HPF_VACATION_SHORT-BLACK_2.webp',
      '/Featured/COLLECTION/MenSwear/Vacation Sweatshort/FG9M15-9924HPF_VACATION_SHORT-BLACK_3.webp',
      '/Featured/COLLECTION/MenSwear/Vacation Sweatshort/FG9M15-9924HPF_VACATION_SHORT-BLACK_4.webp'
    ],
    colors: ['Black', 'Navy', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Vacation Sweatshort is the perfect blend of comfort and style. Crafted from premium cotton sweatshirt fabric with a relaxed fit and tapered leg. Features elastic waistband with drawstring, side pockets, and cuffed hem. Ideal for casual wear or vacation mode. Finished with the iconic FANG label.',
    details: ['• 100% COTTON SWEATSHIRT FABRIC', '• RELAXED FIT', '• ELASTIC WAISTBAND WITH DRAWSTRING', '• SIDE POCKETS', '• CUFFED HEM', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'VACATION SWEATSHORT',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'WAIST WIDTH', values: ['16', '17', '18', '19', '20', '21'] },
        { label: 'LENGTH', values: ['17', '18', '19', '20', '21', '22'] }
      ]
    }
  },
  'mens-sunfaded-half-raglan-hoodie': {
    title: 'Sunfaded Classic Half Raglan Hoodie With Pocket',
    brand: 'FANG',
    price: '$ 325',
    images: [
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_1.webp',
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_2.webp',
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/0099_9CS26_L14_0670.webp',
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/0100_9CS26_L14_0692.webp',
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/0101_9CS26_L14_0700.webp',
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_3.jpg',
      '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_4.jpg'
    ],
    colors: ['Faded Brown', 'Black', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Sunfaded Classic Half Raglan Hoodie combines timeless streetwear aesthetics with premium comfort. Featuring a half raglan sleeve design, kangaroo pocket, and classic hood with drawstrings. Crafted from premium fleece fabric with a relaxed fit. Perfect for layering or wearing as a standalone statement piece. Finished with the iconic FANG label.',
    details: ['• 100% COTTON FLEECE', '• HALF RAGLAN SLEEVES', '• KANGAROO POCKET', '• DRAWSTRING HOOD', '• CLASSIC FIT', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'SUNFADED CLASSIC HALF RAGLAN HOODIE WITH POCKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['28', '29', '30', '31', '32', '33'] }
      ]
    }
  },
  'mens-straight-5-pocket': {
    title: 'Straight 5 Pocket Jeans',
    brand: 'FANG',
    price: '$ 285',
    images: [
      '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_1_f6790eca-7ff6-4bf9-ba73-2c1cccb47578.jpg',
      '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_2_bc2db658-8d38-46b4-97bf-d1a715604ab6.jpg',
      '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_3_85e62ee5-6d91-4f61-9e2d-ca8d258634f2.jpg',
      '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_4_48fcef24-4ac4-46a3-ad44-e82bc8a088d4.jpg',
      '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/0165_9CS26_L41_0216.webp'
    ],
    colors: ['Medium Indigo', 'Black', 'Light Wash'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    description: 'The Straight 5 Pocket Jeans deliver classic streetwear style with premium denim construction. Featuring a straight leg silhouette, classic 5-pocket design, and comfortable tapered fit. Crafted from high-quality indigo denim with a natural fade for authentic vintage appeal. Perfect for everyday wear or elevated casual looks. Finished with the iconic FANG label.',
    details: ['• 100% COTTON DENIM', '• STRAIGHT LEG CUT', '• CLASSIC 5-POCKET DESIGN', '• NATURAL INDIGO FADE', '• BUTTON & ZIP CLOSURE', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'STRAIGHT 5 POCKET JEANS',
      measurements: [
        { label: 'SIZE', values: ['28', '30', '32', '34', '36', '38'] },
        { label: 'WAIST WIDTH', values: ['28', '30', '32', '34', '36', '38'] },
        { label: 'INSEAM', values: ['30', '30', '30', '30', '30', '30'] }
      ]
    }
  },
  'mens-nylon-padded-sport-short': {
    title: 'Nylon Taffeta Padded Sport Short',
    brand: 'FANG',
    price: '$ 245',
    images: [
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_1.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_2.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_3.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_4.webp'
    ],
    colors: ['Off Black', 'Navy', 'Charcoal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Nylon Taffeta Padded Sport Short is engineered for movement with premium technical fabric and elevated street utility. Built with lightweight padded structure, elastic waistband, and a clean athletic silhouette. Designed for all-day comfort while keeping a sharp urban profile.',
    details: ['• NYLON TAFFETA SHELL', '• LIGHTWEIGHT PADDED CONSTRUCTION', '• ELASTIC WAISTBAND', '• SIDE SEAM POCKETS', '• RELAXED ATHLETIC FIT', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'NYLON TAFFETA PADDED SPORT SHORT',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'WAIST WIDTH', values: ['15', '16', '17', '18', '19', '20'] },
        { label: 'LENGTH', values: ['17', '18', '19', '20', '21', '22'] }
      ]
    }
  },
  'mens-nylon-padded-bomber-jacket': {
    title: 'Nylon Taffeta Padded Bomber Jacket',
    brand: 'FANG',
    price: '$ 495',
    images: [
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_1.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_2.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_3.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_4.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/0221_9CS26_L64_5465.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/0222_9CS26_L64_5496.webp'
    ],
    colors: ['Off Black', 'Forest', 'Olive'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Nylon Taffeta Padded Bomber Jacket merges military-inspired structure with modern luxury streetwear. It features a padded body, technical nylon shell, and ribbed finishing for a sculpted fit. A standout outer layer for transitional weather and night-forward styling.',
    details: ['• BONDED NYLON TAFFETA', '• PADDED INSULATION', '• TWO-WAY ZIP FRONT', '• RIBBED CUFFS AND HEM', '• TECHNICAL PANEL CONSTRUCTION', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'NYLON TAFFETA PADDED BOMBER JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['22', '23', '24', '25', '26', '27'] },
        { label: 'LENGTH', values: ['25', '26', '27', '28', '29', '30'] }
      ]
    }
  },
  'mens-nylon-belted-duffle': {
    title: 'Nylon Belted Duffle',
    brand: 'FANG',
    price: '$ 625',
    images: [
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_1.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_2.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_3.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_4.jpg',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_5.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_6.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_7.webp',
      '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/2_fd0df698-00da-458d-8145-05c0a06f0157.webp'
    ],
    colors: ['Black', 'Charcoal', 'Stone'],
    sizes: ['ONE SIZE'],
    description: 'The Nylon Belted Duffle is a statement carry piece built for travel, training, and daily rotation. Constructed from durable technical nylon with a belted compression system and oversized interior storage. Combines practical function with FANG signature edge.',
    details: ['• DURABLE NYLON BODY', '• BELTED EXTERIOR STRAPS', '• DETACHABLE SHOULDER STRAP', '• ZIP TOP CLOSURE', '• INTERNAL ORGANIZER POCKETS', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'NYLON BELTED DUFFLE',
      measurements: [
        { label: 'SIZE', values: ['ONE SIZE'] },
        { label: 'WIDTH', values: ['22'] },
        { label: 'HEIGHT', values: ['13'] },
        { label: 'DEPTH', values: ['10'] }
      ]
    }
  },
  'mens-nubuck-belted-pouch': {
    title: 'Nubuck Leather Belted Pouch',
    brand: 'FANG',
    price: '$ 445',
    images: [
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_1.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_2.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_3.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_4.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_5.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_6.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_7.webp',
      '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/1_f1f13457-8b9c-4d50-85fb-044faefb66f2.webp'
    ],
    colors: ['Black', 'Dark Brown', 'Sand'],
    sizes: ['ONE SIZE'],
    description: 'The Nubuck Leather Belted Pouch brings utility and luxury into one compact accessory. Cut from premium nubuck leather with an adjustable belted strap and structured silhouette. Designed to be worn crossbody or at the waist for a sharp, functional finish.',
    details: ['• PREMIUM NUBUCK LEATHER', '• ADJUSTABLE BELTED STRAP', '• STRUCTURED BODY', '• METAL ZIP CLOSURE', '• MULTI-WEAR FUNCTIONALITY', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'NUBUCK LEATHER BELTED POUCH',
      measurements: [
        { label: 'SIZE', values: ['ONE SIZE'] },
        { label: 'WIDTH', values: ['9'] },
        { label: 'HEIGHT', values: ['6'] },
        { label: 'DEPTH', values: ['2.5'] }
      ]
    }
  },
  'mens-double-knit-crewneck-sweater': {
    title: 'Double Knit Linen Wool Cotton Crewneck Sweater',
    brand: 'FANG',
    price: '$ 385',
    images: [
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/FG9M20-206DKLW_CREW_NECK_SWEATER-CREAM_1.webp',
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/FG9M20-206DKLW_CREW_NECK_SWEATER-CREAM_2.webp',
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/FG9M20-206DKLW_CREW_NECK_SWEATER-CREAM_3.webp',
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/FG9M20-206DKLW_CREW_NECK_SWEATER-CREAM_4.webp',
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/0201_9CS26_L56_3155.webp',
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/0202_9CS26_L56_3170.webp',
      '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/0203_9CS26_L56_3173.webp'
    ],
    colors: ['Cream', 'Black', 'Heather Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Double Knit Linen Wool Cotton Crewneck Sweater delivers refined texture with a relaxed modern silhouette. The blended yarn composition balances breathability, warmth, and structure for year-round wear. An elevated essential that transitions easily from day to night.',
    details: ['• LINEN / WOOL / COTTON BLEND', '• DOUBLE KNIT CONSTRUCTION', '• CLASSIC CREWNECK', '• RIBBED CUFFS AND HEM', '• RELAXED FIT', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'DOUBLE KNIT LINEN WOOL COTTON CREWNECK SWEATER',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['19', '20', '21', '22', '23', '24'] },
        { label: 'LENGTH', values: ['25', '26', '27', '28', '29', '30'] }
      ]
    }
  },
  'mens-cotton-rayon-tee': {
    title: 'Cotton Rayon Tee',
    brand: 'FANG',
    price: '$ 145',
    images: [
      '/Featured/COLLECTION/MenSwear/Cotton Rayon Tee/FG9M10-9930CRY_CLEAN_NECK_SS_TEE-BLACK_1.webp',
      '/Featured/COLLECTION/MenSwear/Cotton Rayon Tee/FG9M10-9930CRY_CLEAN_NECK_SS_TEE-BLACK_2.webp',
      '/Featured/COLLECTION/MenSwear/Cotton Rayon Tee/FG9M10-9930CRY_CLEAN_NECK_SS_TEE-BLACK_3.jpg',
      '/Featured/COLLECTION/MenSwear/Cotton Rayon Tee/FG9M10-9930CRY_CLEAN_NECK_SS_TEE-BLACK_4.webp'
    ],
    colors: ['Black', 'White', 'Charcoal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Cotton Rayon Tee is a minimalist staple with a premium hand feel and fluid drape. Designed with a clean neckline, precise cut, and smooth finish for easy layering. Built for daily wear with elevated comfort and understated attitude.',
    details: ['• COTTON RAYON BLEND', '• CLEAN NECKLINE', '• SOFT DRAPE HAND FEEL', '• REGULAR FIT', '• LIGHTWEIGHT CONSTRUCTION', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'COTTON RAYON TEE',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['18', '19', '20', '21', '22', '23'] },
        { label: 'LENGTH', values: ['27', '28', '29', '30', '31', '32'] }
      ]
    }
  },
  'mens-classic-trucker-jacket': {
    title: 'Classic Trucker Jacket',
    brand: 'FANG',
    price: '$ 465',
    images: [
      '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/FG9M42-9909DNMMI_CLASSIC_TRUCKER_JACKET-MEDIUM_INDIGO_1.jpg',
      '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/FG9M42-9909DNMMI_CLASSIC_TRUCKER_JACKET-MEDIUM_INDIGO_2.jpg',
      '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/FG9M42-9909DNMMI_CLASSIC_TRUCKER_JACKET-MEDIUM_INDIGO_3.jpg',
      '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/0165_9CS26_L41_0216_16074f96-fe5e-48ab-b409-a0ec45b403a7.webp',
      '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/0167_9CS26_L41_0272.jpg',
      '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/0168_9CS26_L41_0280.webp'
    ],
    colors: ['Medium Indigo', 'Black', 'Light Indigo'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Classic Trucker Jacket channels vintage denim attitude through a modern tailored fit. It features structured seams, chest pockets, and premium washed denim for depth and texture. A core layer that sharpens any streetwear silhouette.',
    details: ['• PREMIUM DENIM BODY', '• CLASSIC TRUCKER SILHOUETTE', '• BUTTON FRONT CLOSURE', '• FLAP CHEST POCKETS', '• ADJUSTABLE WAIST TABS', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'CLASSIC TRUCKER JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['21', '22', '23', '24', '25', '26'] },
        { label: 'LENGTH', values: ['24', '25', '26', '27', '28', '29'] }
      ]
    }
  },
  'mens-bonded-nylon-tech-track-jacket': {
    title: 'Bonded Nylon Tech Track Jacket',
    brand: 'FANG',
    price: '$ 475',
    images: [
      '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/FG9M32-321PON_TECH_TRACK_JACKET-FOREST_1.webp',
      '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/FG9M32-321PON_TECH_TRACK_JACKET-FOREST_2.webp',
      '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/FG9M32-321PON_TECH_TRACK_JACKET-FOREST_3.webp',
      '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/FG9M32-321PON_TECH_TRACK_JACKET-FOREST_4.jpg',
      '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/0230_9CS26_L67_5920.webp'
    ],
    colors: ['Forest', 'Off Black', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Bonded Nylon Tech Track Jacket is built for movement with a sleek technical profile. Bonded fabrication offers weather resistance and clean structure, while the track-inspired silhouette keeps it sport-luxe. Ideal for layered city styling with functional edge.',
    details: ['• BONDED NYLON CONSTRUCTION', '• TECHNICAL TRACK SILHOUETTE', '• ZIP FRONT CLOSURE', '• FUNCTIONAL SIDE POCKETS', '• WATER-RESISTANT FINISH', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'BONDED NYLON TECH TRACK JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['21', '22', '23', '24', '25', '26'] },
        { label: 'LENGTH', values: ['25', '26', '27', '28', '29', '30'] }
      ]
    }
  },
  'mens-bleached-denim-classic-trucker-jacket': {
    title: 'Bleached Denim Classic Trucker Jacket',
    brand: 'FANG',
    price: '$ 485',
    images: [
      '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/FG9M42-9909DNMBW_CLASSIC_TRUCKER_JACKET-BLEACH_WASH_1.jpg',
      '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/FG9M42-9909DNMBW_CLASSIC_TRUCKER_JACKET-BLEACH_WASH_2.jpg',
      '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/FG9M42-9909DNMBW_CLASSIC_TRUCKER_JACKET-BLEACH_WASH_3.jpg',
      '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/FG9M42-9909DNMBW_CLASSIC_TRUCKER_JACKET-BLEACH_WASH_4.webp',
      '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/0209_9CS26_L59_3928.webp',
      '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/0210_9CS26_L59_3966.webp'
    ],
    colors: ['Bleach Wash', 'Light Indigo', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'The Bleached Denim Classic Trucker Jacket reworks an iconic shape with a high-contrast wash and raw attitude. Built from premium denim with structured tailoring and statement texture. Designed to stand out while remaining easy to pair with everyday essentials.',
    details: ['• PREMIUM BLEACHED DENIM', '• CLASSIC TRUCKER CUT', '• BUTTON FRONT CLOSURE', '• CHEST FLAP POCKETS', '• ADJUSTABLE WAIST TABS', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: 'BLEACHED DENIM CLASSIC TRUCKER JACKET',
      measurements: [
        { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { label: 'CHEST WIDTH', values: ['21', '22', '23', '24', '25', '26'] },
        { label: 'LENGTH', values: ['24', '25', '26', '27', '28', '29'] }
      ]
    }
  },
  'mens-70s-5-pocket': {
    title: '70s 5 Pkt',
    brand: 'FANG',
    price: '$ 295',
    images: [
      '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_1.jpg',
      '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_2.jpg',
      '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_3.jpg',
      '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_4.jpg',
      '/Featured/COLLECTION/MenSwear/70s 5 Pkt/0200_9CS26_L56_3105.webp'
    ],
    colors: ['Medium Indigo', 'Washed Black', 'Vintage Blue'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    description: 'The 70s 5 Pkt jeans bring retro denim proportions into a modern streetwear rotation. Featuring a heritage rise, straight fit, and clean five-pocket construction in premium indigo denim. Built for statement styling with everyday comfort.',
    details: ['• 100% COTTON DENIM', '• 70S-INSPIRED STRAIGHT FIT', '• CLASSIC FIVE-POCKET CONSTRUCTION', '• BUTTON AND ZIP FLY', '• AUTHENTIC INDIGO WASH', '• FANG LABEL', '• MADE IN USA'],
    inStock: true,
    sizeChart: {
      title: '70S 5 PKT',
      measurements: [
        { label: 'SIZE', values: ['28', '30', '32', '34', '36', '38'] },
        { label: 'WAIST WIDTH', values: ['28', '30', '32', '34', '36', '38'] },
        { label: 'INSEAM', values: ['31', '31', '31', '31', '31', '31'] }
      ]
    }
  }
}

export function getStaticPaths() {
  return {
    paths: Object.keys(productDatabase).map((id) => ({ params: { id } })),
    fallback: false
  }
}

export function getStaticProps() {
  return { props: {} }
}

export default function ProductPage() {
  const router = useRouter()
  const { id } = router.query
  const product = productDatabase[id]
  const { formatPriceFromString } = useCurrency()
  const { addItem } = useCart()

  const [mainImageIndex, setMainImageIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState('White')
  const [selectedSize, setSelectedSize] = useState('')
  const [expandedDetails, setExpandedDetails] = useState({
    details: false,
    shipping: false,
    share: false
  })
  const [sizeChartOpen, setSizeChartOpen] = useState(false)
  const [cartMessage, setCartMessage] = useState('')
  const [realtimeStock, setRealtimeStock] = useState(null)

  useEffect(() => {
    if (!id) return

    let isMounted = true
    const fetchStock = async () => {
      const response = await fetch(`/api/products/${id}`)
      if (!response.ok) return
      const data = await response.json()
      if (isMounted) {
        setRealtimeStock(data.product.quantity)
      }
    }
    fetchStock()

    const stream = new EventSource('/api/inventory/stream')
    stream.addEventListener('inventory', (event) => {
      const payload = JSON.parse(event.data)
      if (payload.productId === id) {
        setRealtimeStock(payload.quantity)
      }
    })

    return () => {
      isMounted = false
      stream.close()
    }
  }, [id])

  const toggleDetail = (section) => {
    setExpandedDetails(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleAddToCart = () => {
    const isInStock = realtimeStock !== null ? realtimeStock > 0 : product.inStock
    if (!isInStock) return
    if (!selectedSize) {
      setCartMessage('Please choose a size before adding to cart.')
      return
    }
    const numericPrice = Number.parseFloat(product.price.replace(/[^0-9.]/g, ''))
    addItem({
      id,
      name: product.title,
      image: product.images[0],
      price: Number.isNaN(numericPrice) ? 0 : numericPrice,
      size: selectedSize,
      color: selectedColor
    })
    setCartMessage('Added to cart.')
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white text-black pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg mb-4">Product not found</p>
          <Link href="/products/collection-nine-womenswear" className="text-xs font-light tracking-widest hover:opacity-60">Back to Shop</Link>
        </div>
      </div>
    )
  }
  const isInStock = realtimeStock !== null ? realtimeStock > 0 : product.inStock

  return (
    <>
      <Head>
        <title>{product.title} - FANG</title>
      </Head>

      <div className="min-h-screen bg-white text-black pt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Product Images */}
            <div className="space-y-6">
              {/* Main Image */}
              <div className="aspect-square bg-gray-100 rounded overflow-hidden">
                <img
                  src={product.images[mainImageIndex]}
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImageIndex(idx)}
                    className={`aspect-square bg-gray-100 rounded overflow-hidden border-2 transition ${
                      mainImageIndex === idx ? 'border-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Product ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-6">
              {/* Brand & Title */}
              <div>
                <p className="text-xs font-light tracking-widest text-gray-600 mb-2">{product.brand}</p>
                <h1 className="text-4xl font-light tracking-wide mb-2">{product.title}</h1>
                <p className="text-lg font-light">{formatPriceFromString(product.price)}</p>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-xs font-light tracking-widest mb-3">COLOR</label>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border text-xs font-light tracking-widest transition ${
                        selectedColor === color
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 hover:border-black'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-xs font-light tracking-widest">SELECT SIZE</label>
                  <button 
                    onClick={() => setSizeChartOpen(true)}
                    className="text-xs font-light tracking-widest underline hover:opacity-60 transition"
                  >
                    SIZE CHART
                  </button>
                </div>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 text-xs font-light tracking-widest focus:outline-none focus:border-black"
                >
                  <option value="">Choose a size</option>
                  {product.sizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              {/* Add to Cart / Out of Stock */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 text-xs font-light tracking-widest transition ${
                  isInStock
                  ? 'bg-gray-300 text-black hover:opacity-80' 
                  : 'bg-black text-white hover:opacity-80'
                }`}
              >
                {isInStock ? 'ADD TO CART' : 'NOTIFY ME WHEN AVAILABLE'}
              </button>
              {cartMessage && <p className="text-xs text-black/70">{cartMessage}</p>}

              {/* Description */}
              <p className="text-xs leading-relaxed text-gray-700">
                {product.description}
              </p>

              {/* Details Section */}
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <button
                  onClick={() => toggleDetail('details')}
                  className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
                >
                  DETAILS
                  <span className="text-lg">{expandedDetails.details ? '−' : '+'}</span>
                </button>
                {expandedDetails.details && (
                  <ul className="text-xs font-light tracking-widest space-y-2 text-gray-700 ml-4">
                    {product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Shipping Policy */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => toggleDetail('shipping')}
                  className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
                >
                  SHIPPING POLICY
                  <span className="text-lg">{expandedDetails.shipping ? '−' : '+'}</span>
                </button>
                {expandedDetails.shipping && (
                  <div className="text-xs font-light tracking-widest space-y-2 text-gray-700 mt-4 ml-4">
                    <p>• STANDARD PROCESSING TIME FOR ORDERS IS 3-5 BUSINESS DAYS TO BE PROCESSED AND SHIPPED.</p>
                    <p>• READ OUR FULL SHIPPING POLICY <Link href="#" className="underline hover:opacity-60">HERE</Link>.</p>
                  </div>
                )}
              </div>

              {/* Share */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => toggleDetail('share')}
                  className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
                >
                  SHARE
                  <span className="text-lg">{expandedDetails.share ? '−' : '+'}</span>
                </button>
                {expandedDetails.share && (
                  <div className="flex gap-6 text-xs font-light tracking-widest mt-4">
                    <Link href="#" className="hover:opacity-60 transition">FACEBOOK</Link>
                    <Link href="#" className="hover:opacity-60 transition">TWITTER</Link>
                    <Link href="#" className="hover:opacity-60 transition">EMAIL</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Size Chart Modal */}
        {sizeChartOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto p-12 relative">
              {/* Close Button */}
              <button 
                onClick={() => setSizeChartOpen(false)}
                className="absolute top-6 right-6 text-2xl text-gray-600 hover:text-black transition"
              >
                ✕
              </button>

              {/* Title */}
              <h2 className="text-lg font-light tracking-widest mb-4">SIZE GUIDES</h2>
              
              {/* Product Name */}
              <p className="text-xs font-light tracking-widest text-gray-600 mb-4 uppercase">{product.sizeChart.title}</p>
              
              {/* Helper Text */}
              <p className="text-xs font-light tracking-widest text-gray-600 mb-8">TO HELP YOU DETERMINE THE BEST SIZE FOR YOU, SEE THE PRODUCT MEASUREMENTS.</p>
              
              {/* Size Chart Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-light tracking-widest">
                  <tbody>
                    {product.sizeChart.measurements.map((row, idx) => (
                      <tr key={idx} className={idx > 0 ? 'border-t border-gray-200' : ''}>
                        <td className="py-3 pr-6 text-gray-600 whitespace-nowrap w-32">{row.label}</td>
                        {row.values.map((val, vidx) => (
                          <td key={vidx} className="py-3 px-4 text-right">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
      <RecentlyViewed currentProductId={id} />
      <Footer />
    </>
  )
}
