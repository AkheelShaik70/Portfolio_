export const layers = [
  {
    id: 'frontend', label: 'React Frontend',
    responsibility: 'Renders the role-specific screens and forms, and sends requests to the backend.',
    example: 'A customer fills in the new ticket form and React sends the details to the API.',
    talksTo: 'Calls the REST API over HTTP and attaches the signed-in user\u2019s token to protected requests.',
    tech: ['React.js', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'rest', label: 'REST API',
    responsibility: 'The contract between front end and back end: resources, HTTP methods and JSON payloads.',
    example: 'A JSON request describes a ticket, and a JSON response returns the saved ticket.',
    talksTo: 'Carries requests from React to the Spring MVC controllers and returns their responses.',
    tech: ['REST', 'JSON', 'Postman for testing'],
  },
  {
    id: 'controller', label: 'Spring Boot Controller',
    responsibility: 'Maps incoming requests to handler methods, checks input and returns HTTP responses.',
    example: 'The ticket handler receives the request and passes it to the service layer.',
    talksTo: 'Receives requests from the REST layer and delegates the work to the Service layer.',
    tech: ['Spring Boot', 'Spring MVC'],
  },
  {
    id: 'service', label: 'Service Layer',
    responsibility: 'Holds the business rules, such as ticket status and priority handling and agent assignment.',
    example: 'Applies the assignment rules before the ticket is saved.',
    talksTo: 'Is called by controllers and uses repositories to read and write data.',
    tech: ['Java 21', 'Spring Boot'],
  },
  {
    id: 'repository', label: 'Repository Layer',
    responsibility: 'Reads and writes entities without hand-written boilerplate.',
    example: 'Saves a ticket and loads tickets for a given user.',
    talksTo: 'Is called by services; Hibernate turns its operations into SQL for MySQL.',
    tech: ['Spring Data JPA', 'Hibernate'],
  },
  {
    id: 'database', label: 'MySQL Database',
    responsibility: 'Stores users, tickets and related records persistently.',
    example: 'A ticket row is stored together with its status and priority.',
    talksTo: 'Is accessed by Hibernate through the repository layer.',
    tech: ['MySQL', 'MySQL Workbench'],
  },
]

export const security = {
  id: 'security', label: 'Spring Security + JWT',
  responsibility: 'A cross-cutting layer that authenticates users and enforces Customer, Agent and Admin permissions on API requests.',
  example: 'Sign-in (or Google OAuth2) leads to a JWT, and protected requests are checked for a valid token and the right role.',
  talksTo: 'Sits in front of the controllers; the React app sends the token with each protected request.',
  tech: ['Spring Security', 'JWT', 'Google OAuth2', 'BCrypt'],
}
