# Technical Specification: Automated News Curator

## 1. Introduction
This document outlines the technical specifications for an Automated News Curator application. The application will automatically scan predefined news websites and blogs, filter content based on user-configured keywords, and provide a daily summary of relevant articles. The system will be built using ReactJS for the frontend, NodeJS for the backend, and SQLite as the database, with no authentication required.

## 2. Architecture Overview
The system will follow a client-server architecture:
*   **Frontend (Client):** Developed with ReactJS, providing the user interface for configuration and viewing news.
*   **Backend (Server):** Developed with NodeJS (Express.js), serving RESTful APIs, managing data persistence, and executing the automated news scraping logic.
*   **Database:** SQLite, a lightweight, file-based relational database, will be used for storing configuration (keywords, sources) and scraped news articles.

```
+------------------+
|     ReactJS      |
|     Frontend     |
| (User Interface) |
+--------+---------+
         | (HTTP/REST API)
         V
+--------+---------+
|      NodeJS      |
|      Backend     |
|   (Express.js)   |
+--------+---------+
         | (Database Connection)
         V
+--------+---------+
|      SQLite      |
|    (Database)    |
+------------------+

+-----------------------+
| Web Scraper / Scheduler |
| (part of NodeJS Backend)|
+-----------+-----------+
            |
            V
+------------------------+
| External News Websites |
|        / Blogs         |
+------------------------+
```

## 3. Frontend (ReactJS)

### 3.1. Technologies
*   **Framework:** ReactJS
*   **Package Manager:** npm / yarn
*   **HTTP Client:** Axios
*   **Styling:** Basic CSS or a lightweight UI library (e.g., Material-UI, Ant Design for components)

### 3.2. Key Components
*   **Dashboard Component:** Main landing page displaying a summary of recent articles or the daily news compilation.
*   **Keywords Management Component:** UI for adding, editing, and deleting keywords.
*   **News Sources Management Component:** UI for adding, editing, and deleting news website URLs.
*   **Article List Component:** Displays a paginated list of all scraped articles.
*   **Daily Summary Component:** Displays articles grouped by date as daily summaries.
*   **Configuration Component:** For setting scan frequency and triggering manual scans.

### 3.3. Data Flow
*   User interactions trigger actions that send HTTP requests to the NodeJS backend via Axios.
*   Backend responses update the React component states, rendering new data.

### 3.4. Routing
*   `/:` (Dashboard/Daily Summary)
*   `/keywords`: Manage keywords
*   `/sources`: Manage news sources
*   `/articles`: View all articles
*   `/settings`: Configure scan schedule, trigger manual scan

## 4. Backend (Node.js/Express)

### 4.1. Technologies
*   **Runtime:** Node.js
*   **Web Framework:** Express.js
*   **Database Driver:** `sqlite3`
*   **ORM/Query Builder (Optional but Recommended):** Sequelize or Knex.js
*   **Web Scraper:** `cheerio` (for static HTML parsing) or `puppeteer` (for dynamic/JS-rendered pages, if needed)
*   **Scheduler:** `node-cron`
*   **HTTP Client (for scraping):** `axios` or `node-fetch`

### 4.2. API Endpoints
All endpoints will return JSON responses.

*   **Keywords API**
    *   `GET /api/keywords`: Retrieve all keywords.
    *   `POST /api/keywords`: Add a new keyword.
    *   `PUT /api/keywords/:id`: Update an existing keyword.
    *   `DELETE /api/keywords/:id`: Delete a keyword.

*   **News Sources API**
    *   `GET /api/sources`: Retrieve all news sources.
    *   `POST /api/sources`: Add a new news source.
    *   `PUT /api/sources/:id`: Update an existing news source.
    *   `DELETE /api/sources/:id`: Delete a news source.

*   **Articles API**
    *   `GET /api/articles`: Retrieve all scraped articles (paginated).
    *   `GET /api/articles/summary/daily`: Retrieve daily news summaries (grouped by date).

*   **Scanning API**
    *   `POST /api/scan/trigger`: Manually trigger a news scan.
    *   `GET /api/scan/status`: Get the current status of the scanner.
    *   `PUT /api/scan/schedule`: Update the scan schedule (e.g., daily time).

### 4.3. Core Modules
*   **`server.js`:** Main entry point, sets up Express app, middleware, and routes.
*   **`config.js`:** Manages environment variables and application settings.
*   **`database.js`:** Handles SQLite connection and initialization, defines database schema.
*   **`controllers/`:** Contains logic for handling API requests and responses.
*   **`services/`:** Business logic, including:
    *   `keywordService.js`
    *   `sourceService.js`
    *   `articleService.js`
    *   `scraperService.js`: Contains the web scraping logic.
    *   `schedulerService.js`: Manages the `node-cron` tasks.

### 4.4. Web Scraping Logic (`scraperService.js`)
*   Iterate through configured news sources.
*   Fetch HTML content of each URL using `axios`.
*   Parse HTML using `cheerio` to extract article titles, URLs, and potentially short descriptions/snippets.
*   Implement intelligent parsing rules per source (e.g., identifying common article link patterns, title tags).
*   Filter extracted articles against all active keywords (case-insensitive search in title/snippet).
*   Store unique, relevant articles in the `articles` table.
*   Handle network errors, parsing errors, and invalid URLs gracefully.

### 4.5. Scheduler (`schedulerService.js`)
*   Utilize `node-cron` to schedule the `scraperService` to run at a configurable interval (e.g., daily at a specific time).
*   Allow programmatic update of the cron job schedule based on user settings.

### 4.6. Error Handling
*   Implement centralized error handling middleware in Express.
*   Log errors with relevant details (timestamp, endpoint, error message, stack trace).
*   Return appropriate HTTP status codes (e.g., 400 for bad request, 404 for not found, 500 for server error).

## 5. Database (SQLite)

### 5.1. Schema Design
*   **`keywords` table**
    *   `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
    *   `keyword` (TEXT UNIQUE NOT NULL)
    *   `createdAt` (TEXT DEFAULT CURRENT_TIMESTAMP)
    *   `updatedAt` (TEXT DEFAULT CURRENT_TIMESTAMP)

*   **`sources` table**
    *   `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
    *   `name` (TEXT NOT NULL) - Optional, human-readable name for the source
    *   `url` (TEXT UNIQUE NOT NULL)
    *   `lastScanned` (TEXT)
    *   `createdAt` (TEXT DEFAULT CURRENT_TIMESTAMP)
    *   `updatedAt` (TEXT DEFAULT CURRENT_TIMESTAMP)

*   **`articles` table**
    *   `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
    *   `title` (TEXT NOT NULL)
    *   `url` (TEXT UNIQUE NOT NULL)
    *   `source_id` (INTEGER, FOREIGN KEY REFERENCES `sources`(`id`))
    *   `snippet` (TEXT) - Optional short description/summary
    *   `publishedDate` (TEXT) - Date extracted from article, if available
    *   `scrapedAt` (TEXT DEFAULT CURRENT_TIMESTAMP)

### 5.2. Data Access
*   Use `sqlite3` directly or an ORM like Sequelize to interact with the database.
*   Implement CRUD operations for keywords, sources, and articles.
*   Ensure proper indexing for frequently queried columns (e.g., `url` in `articles`).

## 6. Security (No Authentication)
*   As per the project description, there will be **no authentication** layer implemented. All users accessing the application will have full access to configuration and data.
*   It is crucial to understand that this implies the application should only be deployed in a trusted, isolated environment or for personal use where security is not a primary concern.

## 7. Deployment Considerations
*   **Local Development:** Run `npm start` for both React frontend (e.g., `react-scripts start`) and Node.js backend.
*   **Production:**
    *   React frontend can be built using `react-scripts build` and served statically by the Node.js Express server or a separate web server (e.g., Nginx).
    *   Node.js backend can be deployed using process managers like PM2 or containerized with Docker.
    *   The SQLite database file should be persistent.

## 8. Future Enhancements (Out of Scope for Initial Release)
*   User Authentication and Authorization.
*   More sophisticated article content parsing (e.g., full article text extraction, NLP for summarization).
*   Configurable scraping rules per source (e.g., specific CSS selectors).
*   Notifications (e.g., email digest of daily news).
*   Advanced search and filtering for articles.
*   Support for multiple scraping agents/proxies.
*   Sentiment analysis of articles.