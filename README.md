
# CS-465 Full Stack Development

## Travlr Getaways

**Student:** Arthur Sarkisyan  
**University:** Southern New Hampshire University  
**Course:** CS 465 - Full Stack Development

## Project Overview

Travlr Getaways is a full stack web application developed using the MEAN stack, which consists of MongoDB, Express.js, Angular, and Node.js. The application provides a customer-facing travel website and an administrative single-page application (SPA). Administrators can manage travel packages through a secure login system.

## Architecture

Throughout this course, I worked with different approaches to frontend development. The customer-facing website used Express, HTML, JavaScript, and Handlebars to display travel information. Express handled requests on the server, while Handlebars allowed me to display dynamic content instead of relying entirely on static pages.

The administrative side of the application used Angular to create a single-page application (SPA). Unlike the traditional website, the SPA allows administrators to navigate, add trips, and update existing trips without requiring a full page reload. Both approaches serve different purposes, but Angular provides a more interactive experience for managing data.

MongoDB was used as the backend database because it is a NoSQL database that stores information in flexible documents. This made it easier to store and manage travel information without requiring a traditional relational database structure. MongoDB also works well with JavaScript, Node.js, and Mongoose, making database integration more convenient.

## Functionality

JSON and JavaScript are related, but they serve different purposes. JavaScript is a programming language used to implement application logic, while JSON is a lightweight data format used to store and exchange information. JSON connects the frontend and backend by allowing the RESTful API to send and receive structured travel data.

Throughout the project, I refactored several parts of the application to improve functionality and efficiency. One example was replacing static travel information with dynamic content using Handlebars. Another example was updating the customer-facing website to retrieve trip information through the RESTful API instead of reading directly from a local JSON file.

I also created reusable Angular components, including trip cards, trip listings, and forms for adding and editing trips. Reusable UI components reduce unnecessary code duplication, improve consistency, and make the application easier to maintain and update.

## Testing

Testing was an important part of developing the full stack application. I used Postman to test RESTful API endpoints and verify that requests returned the expected results. GET requests were used to retrieve travel information, POST requests were used to add new trips, and PUT requests were used to update existing trips.

An endpoint is a specific URL that allows the frontend or another client to communicate with the backend. Testing these endpoints helped me verify that the application could communicate with MongoDB and properly manage travel information.

During the final iteration, I implemented secure login authentication using JSON Web Tokens (JWT). Adding security made testing more challenging because protected administrative endpoints required valid authentication tokens. Testing needed to account for both authorized and unauthorized requests.

This experience helped me understand why security must be considered throughout the development process. A full stack application should not only function correctly but also protect its data and prevent unauthorized access.

## Reflection

This course has helped me move closer to my professional goal of becoming a software developer. Before completing this course, I had experience with programming and database development, but this project helped me better understand how different technologies work together to create a complete application.

Throughout the course, I developed skills in JavaScript, Node.js, Express, Angular, MongoDB, RESTful API development, authentication, and application testing. I also gained more experience using GitHub for version control and Postman for API testing.

One of the most valuable skills I developed was troubleshooting problems across different parts of an application. Working through errors helped me become more comfortable with debugging, researching solutions, and understanding how changes to one part of an application can affect another.

Completing Travlr Getaways has given me a full stack development project that I can include in my professional portfolio and showcase to potential employers. The knowledge and experience I gained throughout this course will help me become a more marketable candidate as I continue pursuing my career in software development.
