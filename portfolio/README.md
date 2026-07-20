# Ajinkya Bhondave — Portfolio (Spring Boot + Tailwind CSS)

A full-stack personal portfolio site. Backend: Java Spring Boot (REST API + H2 database
for the contact form). Frontend: HTML, Tailwind CSS, vanilla JavaScript.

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

### Or run from the terminal
```bash
mvn spring-boot:run
```

If you don't have Maven installed globally, generate the wrapper first (one-time):
```bash
mvn -N wrapper:wrapper
./mvnw spring-boot:run      # Mac/Linux
mvnw.cmd spring-boot:run    # Windows
```

## Project structure

```
portfolio/
├── pom.xml
├── src/main/java/com/portfolio/
│   ├── PortfolioApplication.java       # main entry point
│   ├── controller/
│   │   ├── ContactController.java      # REST API: POST/GET /api/contact
│   │   └── GlobalExceptionHandler.java # clean validation error responses
│   ├── model/ContactMessage.java       # JPA entity for contact form data
│   └── repository/ContactMessageRepository.java
└── src/main/resources/
    ├── application.properties          # server + H2 DB config
    └── static/
        ├── index.html                  # the whole one-page site
        ├── css/style.css                # animations, scrollbar
        └── js/script.js                 # dark mode, form, animations
```

## Testing the contact form

Submit the form on the site, then check it saved correctly by visiting:
`http://localhost:8080/api/contact` (lists all submitted messages as JSON)

Or view it in a database browser at `http://localhost:8080/h2-console`
(JDBC URL: `jdbc:h2:mem:portfoliodb`, username: `sa`, no password)

> Note: H2 is in-memory — data resets every time you restart the app. For a real
> deployment, swap it for MySQL/PostgreSQL and update `application.properties`.

## Deploying so you can add the live link to LinkedIn

Good free options for a Spring Boot app:
- **Render.com** — connect your GitHub repo, it auto-builds and deploys Maven/Spring Boot apps
- **Railway.app** — similar one-click deploy from GitHub
- **Fly.io** — deploy via Docker (a bit more setup, more control)

Steps (Render, easiest):
1. Push this project to a GitHub repo
2. Go to render.com → New → Web Service → connect your repo
3. Build command: `mvn clean package`
4. Start command: `java -jar target/portfolio-1.0.0.jar`
5. Once deployed, you'll get a live URL like `https://ajinkya-portfolio.onrender.com`
6. Add that link to your LinkedIn "Featured" section or contact info

## Customizing

- Edit text/projects directly in `src/main/resources/static/index.html`
- Update skills list in `src/main/resources/static/js/script.js` (the `skills` array)
- Resume link and social links are in the Hero section of `index.html`
