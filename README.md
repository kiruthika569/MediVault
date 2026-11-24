# 🏥 MediVault – Digital Healthcare Record Management System

## 📌 Project Overview

MediVault is a web-based healthcare record management platform designed to simplify the storage, organization, and management of patient information.

The application integrates Google authentication, MongoDB database storage, an interactive patient management dashboard, and JSON/FHIR data export functionality to streamline digital healthcare record management.

## 🎯 Objectives

- Digitize patient information and healthcare records.
- Simplify patient record management.
- Store and retrieve patient information using MongoDB.
- Provide convenient user authentication.
- Enable standardized healthcare data exchange.
- Improve healthcare information accessibility.

## ✨ Key Features

- **Google Authentication:** Enables users to sign in using their Google accounts.
- **Patient Management:** Allows users to add and manage patient information.
- **MongoDB Integration:** Stores and manages patient records in a NoSQL database.
- **Interactive Dashboard:** Provides a centralized interface for managing healthcare records.
- **Flexible Storage:** Provides local and cloud-based storage options.
- **JSON Export:** Supports exporting patient records in JSON format.
- **FHIR Export:** Supports standardized healthcare data exchange.
- **Modern User Interface:** Features an interactive landing page with floating particle animations.
- **Responsive Design:** Provides a user-friendly interface across different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application functionality |
| HTML & CSS | User interface and styling |
| MongoDB | Patient data storage and management |
| Google OAuth | User authentication |
| JSON | Structured data representation |
| FHIR | Healthcare data interoperability |
| Visual Studio Code | Development environment |
| Git & GitHub | Version control |

## ⚙️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[MediVault Landing Page]
    B --> C[Google Authentication]
    C --> D[Storage Selection]
    D --> E[Patient Dashboard]
    E --> F[Patient Record Management]
    F <--> G[(MongoDB Database)]
    F --> H[JSON Export]
    F --> I[FHIR Export]
```

## 🔄 Working Principle

1. The user accesses the MediVault landing page.
2. The user signs in using Google authentication.
3. The user selects a preferred storage option.
4. The patient management dashboard is displayed.
5. Patient information is entered and managed through the dashboard.
6. Patient records are stored and retrieved using MongoDB.
7. Healthcare records can be exported in JSON or FHIR format.

## 🗄️ Database Management

MediVault uses MongoDB, a NoSQL document-oriented database, to store and manage patient information.

### Advantages of MongoDB

- Flexible document-based data storage.
- Efficient data retrieval and management.
- Support for structured and semi-structured healthcare data.
- Scalable database architecture.
- Easy management of patient records.

## 📂 Healthcare Data Interoperability

MediVault supports FHIR-based data export to demonstrate standardized healthcare information exchange.

FHIR stands for **Fast Healthcare Interoperability Resources**, a healthcare data exchange standard designed to improve interoperability between healthcare applications.

## 🌐 Applications

- Digital healthcare record management.
- Hospital and clinic management.
- Patient information organization.
- Electronic health record systems.
- Healthcare data exchange.
- Digital healthcare administration.

## 📚 Learning Outcomes

- React.js application development.
- Google OAuth integration.
- MongoDB database integration.
- NoSQL database management.
- Patient dashboard design.
- Healthcare data management.
- JSON and FHIR data handling.
- Git and GitHub version control.

## 🚀 Future Enhancements

- Role-based access control.
- Encrypted healthcare record storage.
- Appointment scheduling.
- Medical report management.
- Advanced patient search and filtering.
- AI-powered healthcare insights.
- Integration with hospital management systems.

## 💼 Internship Project

This project was developed during the **Full Stack Development Internship at Yaane Technologies LLP**, providing practical experience in healthcare application development, database integration, authentication, and user interface design.

## 📖 Project Status

MediVault is a healthcare application prototype intended for demonstration and educational purposes. Production use with real patient information requires additional security, privacy, and regulatory compliance measures.

## 👩‍💻 Developer

**Kiruthika Loganathan**

- B.Tech – Artificial Intelligence and Data Science
- KPR Institute of Engineering and Technology
- GitHub: [kiruthika569](https://github.com/kiruthika569)

---

⭐ If you find this project interesting, consider giving the repository a star!

**MediVault – Simplifying Healthcare Through Digital Innovation.**
