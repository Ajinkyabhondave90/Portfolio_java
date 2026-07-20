# Ajinkya Bhondave — Portfolio 

A full-stack personal portfolio site.
Backend: Java Spring Boot (REST API + H2 database for the contact form). 
Frontend: HTML, Tailwind CSS, vanilla JavaScript.

## Requirements

- **Java 17+** (JDK) — check with `java -version`
- **Maven** (or use the included `mvnw` wrapper if you add one — see note below)
- **VS Code** with the **Extension Pack for Java** and **Spring Boot Extension Pack**
  (search these in the VS Code Extensions tab)

## How to run in VS Code

1. Unzip this project and open the `portfolio` folder in VS Code
2. Let VS Code index the Maven project (it will prompt to install Java extensions if missing — accept)
3. Open `src/main/java/com/portfolio/PortfolioApplication.java`
4. Click the **Run** button above the `main` method (or press `F5`)
5. Once it starts, open your browser to: **http://localhost:8080**


## Project structure

portfolio/
├── pom.xml
├── src/main/java/com/portfolio/
│   ├── PortfolioApplication.java     
│   ├── controller/
│   │   ├── ContactController.java     
│   │   └── GlobalExceptionHandler.java 
│   ├── model/ContactMessage.java       
│   └── repository/ContactMessageRepository.java
└── src/main/resources/
    ├── application.properties          
    └── static/
        ├── index.html                  
        ├── css/style.css               
        └── js/script.js                 

## Author
Ajinkya Bhondve

