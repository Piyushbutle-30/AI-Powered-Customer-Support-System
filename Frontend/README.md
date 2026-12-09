# AI-Powered Customer Support and Complaint Management System

## Project Overview

The **AI-Powered Customer Support and Complaint Management System** is a C-DAC PGCP-AC Final Project.

The system aims to develop an intelligent customer support platform that automates complaint management using Artificial Intelligence, Machine Learning, Natural Language Processing (NLP), and Generative AI.

Customers can register, submit complaints, track ticket status, and interact with an AI-powered chatbot. The system automatically analyzes customer complaints, identifies their categories, detects sentiment, predicts priority, and recommends appropriate departments for complaint resolution.

It also provides AI-generated response suggestions and a Retrieval-Augmented Generation (RAG) based chatbot to answer customer queries using company knowledge-base documents.

## Project Objectives

- Automate customer complaint management.
- Classify complaints using Machine Learning and NLP.
- Identify customer sentiment (Positive, Negative, and Neutral).
- Predict complaint priority and urgency.
- Automatically assign complaints to relevant departments.
- Generate intelligent response suggestions using Generative AI.
- Provide a knowledge-base-based chatbot using RAG.
- Monitor complaint resolution through an interactive dashboard.
- Generate meaningful analytics and reports.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3 / Tailwind CSS
- Axios

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- REST APIs
- Maven

### AI/ML and NLP
- Python
- FastAPI
- Scikit-learn
- Natural Language Processing (NLP)
- Transformers
- TF-IDF
- Logistic Regression
- Random Forest
- Sentiment Analysis

### Generative AI
- Large Language Model (LLM) API
- Retrieval-Augmented Generation (RAG)
- Sentence Transformers
- LangChain
- FAISS / Chroma

### Database
- PostgreSQL

### Development and Testing Tools
- Git and GitHub
- Visual Studio Code
- IntelliJ IDEA / Eclipse
- Postman
- Docker

## Main Modules

1. **User Authentication and Authorization**
   - Customer registration and login.
   - Admin and support staff authentication.
   - Role-based access control.

2. **Customer Complaint Management**
   - Complaint submission.
   - Unique ticket generation.
   - Complaint tracking.
   - Complaint history and status updates.

3. **AI-Powered Complaint Classification**
   - Automatic complaint categorization.
   - NLP-based text processing.
   - Category prediction using Machine Learning.

4. **Sentiment Analysis**
   - Positive, Negative, and Neutral sentiment detection.
   - Customer dissatisfaction identification.
   - Sentiment-based complaint analysis.

5. **Priority Prediction and Department Assignment**
   - Automatic complaint priority prediction.
   - Urgency identification.
   - Intelligent department assignment.
   - Complaint escalation.

6. **Generative AI Response Suggestions**
   - AI-generated customer response suggestions.
   - Context-aware response generation.
   - Support staff response assistance.

7. **RAG-Based AI Chatbot**
   - Customer query assistance.
   - Knowledge-base document retrieval.
   - Policy-based question answering.
   - Frequently Asked Questions (FAQs).

8. **Admin and Support Staff Dashboard**
   - Complaint management.
   - Employee assignment.
   - Ticket monitoring.
   - Complaint resolution tracking.

9. **Analytics and Reports**
   - Complaint category analysis.
   - Sentiment distribution.
   - Average resolution time.
   - Pending and resolved complaints.
   - Department-wise performance.

## Project Architecture

The application follows a frontend-backend architecture with a separate AI microservice.

- **React.js:** User interface and dashboards.
- **Java Spring Boot:** Core backend, business logic, authentication, ticket management, and REST APIs.
- **Python FastAPI:** AI/ML processing, NLP, complaint classification, and Generative AI integration.
- **PostgreSQL:** Application data storage.
- **LLM and RAG:** Intelligent chatbot and AI-generated response suggestions.

## Project Folder Structure

```text
AI-Powered-Customer-Support-System/
│
├── frontend/
│   └── React.js Application
│
├── backend/
│   └── Java Spring Boot Application
│
├── ai-service/
│   └── Python FastAPI Application
│
├── database/
│   ├── schema.sql
│   └── sample_data.sql
│
├── documentation/
│   ├── SRS/
│   ├── UML/
│   ├── ER-Diagram/
│   └── Project-Report/
│
├── deployment/
│
├── .gitignore
├── README.md
└── CONTRIBUTING.md
```

## Project Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd AI-Powered-Customer-Support-System
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Backend Setup

Open the backend folder in IntelliJ IDEA or Eclipse.

Configure PostgreSQL database credentials in the application configuration file.

Run the Spring Boot application using Maven:

```bash
mvn spring-boot:run
```

### 5. AI Service Setup

Navigate to the AI service:

```bash
cd ai-service
```

Create and activate a Python virtual environment:

```bash
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI application:

```bash
uvicorn app.main:app --reload --port 8000
```

Access API documentation:

```text
http://127.0.0.1:8000/docs
```

## Project Team

C-DAC PGCP-AC Final Project Team

## Project Status

Under Development

## Project Repository

AI-Powered Customer Support and Complaint Management System
