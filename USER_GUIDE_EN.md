# Spices & Herbs Website - User Guide

## Overview
Spices & Herbs is a professional electronic showroom website for a spices and herbs company, featuring:
- Home page with Appreciation and Brands sections
- Products page with multiple categories
- About Us page
- Contact Us page with map
- Full admin panel for content management

## Languages
The website supports two languages:
- **English** (default)
- **Arabic**

You can switch languages using the button in the navigation bar.

---

## Admin Panel Login

- **Username:** `admin`
- **Password:** `admin123`

---

## How to Use the Admin Panel

### 1. Managing Products

#### Add a New Product:
1. Go to Admin Panel ← Products
2. Click "Add Product" button
3. Enter the following information:
   - **Product Name** in English and Arabic
   - **Description** in English and Arabic
   - **Category** (Spices, Nuts, Ground Spices, Herbal Products, Perfume Products, Other Products)
   - **Images**: Add image URLs (up to 3 images per product)
4. Click "Save"

#### Edit a Product:
1. Click the pencil icon next to the product
2. Modify the required information
3. Click "Save"

#### Delete a Product:
1. Click the trash icon next to the product
2. Confirm deletion in the popup dialog

### 2. Appreciation Section

1. Go to Admin Panel ← Appreciation Section
2. You can modify:
   - **Title** in English and Arabic
   - **Message** in English and Arabic
   - **Images**: Add image URLs (will be displayed next to the text)
3. Click "Save Changes"

### 3. Brands Section

1. Go to Admin Panel ← Brands Section
2. You can modify:
   - **Title** in English and Arabic
   - **Brand Images**: Add 3 image URLs
3. Click "Save Changes"

### 4. Contact Information & Map

1. Go to Admin Panel ← Contact Info
2. You can modify:
   - **Address** in English and Arabic
   - **Phone Number**
   - **Email**
   - **Map Coordinates** (Latitude, Longitude, Zoom level)
3. Click "Save Changes"

---

## How to Add Images

### Upload Images Online

To add images for products or sections, the images must be available online with a direct URL. You can use:

1. **Imgur** (Free):
   - Go to https://imgur.com
   - Upload your image
   - Copy the direct image URL

2. **Cloudinary** (Free):
   - Sign up for a free account
   - Upload your image
   - Use the direct URL

3. **Any other image hosting service**

### Example Image URL:
```
https://i.imgur.com/abc123.jpg
```

---

## Available Categories

Products are divided into 6 categories:

1. **Spices**
2. **Nuts**
3. **Ground Spices**
4. **Herbal Products**
5. **Perfume Products**
6. **Other Products**

---

## Customizing the Website

### Changing Colors
To change the website colors, edit the `src/App.css` file:

```css
/* Primary color - Amber */
--primary-color: #d97706;

/* Secondary color */
--secondary-color: #92400e;
```

### Changing the Logo
To change the company name/logo, edit these files:
- `src/components/Header.tsx`
- `src/components/Footer.tsx`

### Changing Login Credentials
To change the username and password:
1. Log in to the admin panel
2. You can modify the credentials from the Settings section (coming soon)

Or manually through:
1. Open Developer Tools in browser (F12)
2. Go to Application ← Local Storage
3. Find `spices_admin` and modify the value

---

## Data Storage

All data is stored in **Local Storage** in the user's browser. This means:
- ✅ Data persists even after closing the browser
- ✅ No external database needed
- ⚠️ Data is deleted if user clears browser data
- ⚠️ Data is not shared between different devices

---

## Troubleshooting

### Website Not Working:
1. Make sure to open `index.html` from the main folder
2. Make sure all files exist in the `dist` folder

### Images Not Showing:
1. Make sure image URLs are correct
2. Make sure images are available online
3. Try the image URL directly in the browser

### Cannot Access Admin Panel:
1. Make sure you're using the correct credentials:
   - Username: `admin`
   - Password: `admin123`
2. If you forgot the credentials, clear Local Storage from the browser

---

## Technical Support

For inquiries or assistance, please contact:
- Email: info@spicescompany.com
- Phone: +971 50 123 4567

---

## Important Notes

1. **Showroom Only**: No shopping cart or payment, the website is for display only
2. **Responsive Design**: Works on all devices (mobile, tablet, desktop)
3. **Updates**: Content can be updated anytime from the admin panel
4. **Backup**: We recommend exporting data periodically (this feature coming soon)

---

Website created: February 2026
