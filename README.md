API Integration and Service Architecture
This repository contains four independent micro-applications demonstrating proficiency in consuming external web services, handling asynchronous data stream structures, and decoupling API core logic from application execution flows.

Repository Structure
The project strictly follows the independent projects modality, organizing the codebase into exactly four distinct functional folders:

/streaming-api: Consumes the YouTube Data API v3 to retrieve popular media charts and evaluate engagement metrics dynamically.

/social-media-api: Consumes the Mastodon Trends API to track global microblogging updates and isolate viral data anomalies.

/open-data-api: Consumes the NASA Astronomy Picture of the Day (APOD) API to curate historical data timelines based on documentation density.

/geolocation-api: Consumes the OpenWeatherMap API to compute real-time climate metrics and environmental classification indexes.

Technical Architecture
To achieve maximum abstraction and satisfy strict decoupling requirements, each folder utilizes a uniform two-tier modular design:

Service Module (*Service.js): Encapsulates all network request configurations, handles HTTP response statuses explicitly, implements try/catch structural blocks, and handles backend data modifications before returning information to the runtime environment.

Execution Module (index.js): Serves purely as the execution controller or UI framework interface, handling data presentation layouts and capturing caught exceptions.

Environment Setup
Three of the modules require local environment configuration files to store sensitive credentials safely. Create a file named .env in the root of the respective project directories using the following parameters:

Streaming API Configuration
Path: ./streaming-api/.env

Code snippet
YOUTUBE_API_KEY=your_verified_google_cloud_api_key
Open Data API Configuration
Path: ./open-data-api/.env

Code snippet
NASA_API_KEY=your_registered_nasa_developer_key
Geolocation API Configuration
Path: ./geolocation-api/.env

Code snippet
WEATHER_API_KEY=your_activated_openweather_api_key
Note: The social-media-api module targets open public instances and does not require an authentication environment key.

Dependency Installation and Execution Instructions
Ensure Node.js is installed on your local environment. Navigate directly into the target project folder using a command-line interface to install and run the scripts independently.

1. Running the Streaming Module
Bash
cd streaming-api
npm install
node index.js
2. Running the Social Media Module
Bash
cd ../social-media-api
npm install
node index.js
3. Running the Open Data Module
Bash
cd ../open-data-api
npm install
node index.js
4. Running the Geolocation Module
Bash
cd ../geolocation-api
npm install
node index.js
Error Handling Resilience
All network connections are built defensively against external service faults. In the event of standard client issues (such as invalid credentials) or server problems (such as HTTP 503 service blackouts), the application layer prevents fatal thread runtime crashes, outputs localized error telemetry, and gracefully shuts down execution channels.
