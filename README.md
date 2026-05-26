# 🚀 Smart Product Authenticity Scanner with Fraud Detection & Risk Analysis

A full-stack smart authentication system developed to detect counterfeit products using QR code verification, fraud detection logic, real-time monitoring, and risk analysis.

This project combines Android development, web technologies, and cloud database services to create a modern product verification platform.

---
PROJECT LIVE DEMO - https://smart-product-authentication-cv3b.vercel.app/
 
# 📌 Problem Statement

Counterfeit and duplicate products are increasing rapidly in industries such as:

* Pharmaceuticals
* Electronics
* Cosmetics
* FMCG Products

Traditional systems mostly use:

* QR Codes
* Barcodes
* Manual verification

But these systems have major limitations:

* QR codes can be copied
* Duplicate products look genuine
* No fraud detection
* No scan tracking
* No real-time monitoring

This project solves these issues using intelligent verification and risk analysis.

---

# 🎯 Main Objective

The main objective of this project is:

✅ To verify product authenticity
✅ To detect duplicate QR code usage
✅ To track scan history
✅ To identify suspicious activity
✅ To generate risk scores
✅ To provide real-time admin monitoring

---

# 🛠️ Technologies Used

# 📱 Mobile Application

## Kotlin

Kotlin is used to develop the Android mobile application.

### Why Kotlin?

* Official Android language
* Fast performance
* Less boilerplate code
* Better security
* Modern syntax

### Kotlin Features Used

* Firebase Integration
* QR Scanner Integration
* User Authentication
* Real-Time Data Fetching

---

# 🌐 Web Admin Dashboard

## React.js

React.js is used for the admin dashboard.

### Why React?

* Fast rendering
* Reusable components
* Dynamic UI updates
* Better user experience

### Dashboard Features

* Product Management
* Company Approval
* Fraud Monitoring
* Analytics
* Inquiry Handling

---

# ☁️ Backend & Database

## Firebase

Firebase is used as the backend service.

### Firebase Services Used

## 🔹 Firebase Authentication

Used for:

* User login
* Signup
* Admin authentication

### Authentication Methods

* Email & Password Login

---

## 🔹 Firebase Firestore

Used as the real-time cloud database.

### Collections Used

#### Users

Stores:

* user_id
* name
* email
* role

#### Products

Stores:

* product_id
* product_name
* serial_number

#### ScanHistory

Stores:

* scan_id
* product_id
* risk_score
* scan_time

#### Reports

Stores:

* report_id
* comments
* images

---

## 🔹 Firebase Storage

Used to store:

* Product images
* User uploaded reports
* Screenshots

---

# 📱 Mobile Application Features

## 🔹 User Registration & Login

Users can:

* Create account
* Login securely
* Access product verification features

---

## 🔹 QR Code Scanner

The app scans QR codes using the phone camera.

### Working:

1. Camera opens
2. QR code scanned
3. Product ID extracted
4. Firebase database checked
5. Result displayed

---

## 🔹 Product Verification

After scanning:

* Product authenticity checked
* Risk score generated
* Safe/Fake/Suspicious result shown

---

## 🔹 Scan History

Users can view:

* Previous scans
* Product details
* Risk levels

---

## 🔹 Fraud Reporting

Users can:

* Report suspicious products
* Upload comments/images

---

# 🌐 Admin Dashboard Features

## 🔹 Company Approval

Admin verifies:

* Company registration requests
* Product authenticity permissions

---

## 🔹 Product Management

Admin can:

* Add products
* Update product data
* Delete products

---

## 🔹 Scan Monitoring

Dashboard stores:

* Scan logs
* User activities
* Risk scores

This helps detect:

* Duplicate scans
* Suspicious behavior

---

## 🔹 Fraud Detection

System analyzes:

* Repeated scans
* Scan frequency
* Location behavior

If suspicious activity is detected:

* Fraud alert generated
* Risk score increased

---

## 🔹 Analytics Dashboard

Admin can see:

* Total scans
* Fake detections
* Suspicious products
* User reports

---

# 📊 Risk Score System

The system generates risk scores based on:

* Duplicate scans
* Multiple scan attempts
* Suspicious activity
* User reports

## Risk Levels

### 🟢 Low Risk

Safe Product

### 🟡 Medium Risk

Suspicious Product

### 🔴 High Risk

Fake Product

---

# 🧩 System Architecture

```text
User Mobile App (Kotlin)
        ↓
Firebase Authentication
        ↓
Firestore Database
        ↓
Fraud Detection Logic
        ↓
Risk Score Generation
        ↓
Admin Dashboard (React.js)
```

---

# 🔄 Project Workflow

## Step 1

User logs into the app.

## Step 2

User scans QR code.

## Step 3

QR data sent to Firebase.

## Step 4

Database verifies product.

## Step 5

Fraud detection logic checks:

* Scan count
* Duplicate scans
* Suspicious behavior

## Step 6

Risk score generated.

## Step 7

Result shown to user.

## Step 8

Scan data stored in database.

## Step 9

Admin monitors everything from dashboard.

---

# 💻 Important Code Snippets

# 🔹 Firebase Login

```kotlin
FirebaseAuth.getInstance()
.signInWithEmailAndPassword(email, password)
```

Used for user authentication.

---

# 🔹 Fetch Data from Firestore

```javascript
getDocs(collection(db, "Products"))
```

Used to fetch product details.

---

# 🔹 Store Scan History

```javascript
addDoc(collection(db, "ScanHistory"), {
  productId: id,
  riskScore: score
})
```

Stores scan records in database.

---

# 🔹 Fraud Detection Logic

```javascript
if(scanCount > 5){
   risk = "High"
}
```

If the same QR is scanned multiple times, risk level increases.

---

# 🧪 Testing Performed

The project was tested using:

* Unit Testing
* Integration Testing
* System Testing
* User Acceptance Testing

---

# 🔐 Security Features

* Firebase Authentication
* Role-Based Access Control
* Real-Time Monitoring
* Secure Cloud Database

---

# 🚀 How to Run the Project

# 📱 Run Mobile App

## Requirements

* Android Studio
* Firebase Project
* Android Device / Emulator

## Steps

### 1. Clone Repository

```bash
git clone <repository-url>
```

### 2. Open in Android Studio

### 3. Connect Firebase

### 4. Sync Gradle

### 5. Run Application

---

# 🌐 Run React Admin Dashboard

## Requirements

* Node.js
* VS Code

## Steps

### 1. Open project folder

### 2. Install dependencies

```bash
npm install
```

### 3. Start server

```bash
npm start
```

### 4. Open browser

```text
http://localhost:3000
```

---

# 🌍 Real-World Applications

This project can be used in:

* Pharmaceuticals
* Electronics
* Cosmetics
* FMCG Products
* Luxury Brands

---

# 🔮 Future Scope

Future improvements:

* AI-Based Fraud Detection
* Blockchain Integration
* Offline Verification
* Image-Based Verification

---

# 👨‍💻 Developed By

## Pawan Kumar

MCA Capstone Project
Lovely Professional University

---

# ⭐ GitHub

If you found this project useful, give it a ⭐ on GitHub.
