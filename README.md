# SRD Proxy Server

This project is a RESTful API proxy server that translates incoming HTTP requests to a specified backend URL and wraps the JSON responses in a specific format. It allows configuration of the backend host through environment variables.

## Features

- Proxy incoming HTTP requests to a configurable backend URL.
- Wrap JSON responses in a standardized format.
- Error handling middleware to manage application errors.
- Logging middleware to track incoming requests.
- Environment variable configuration using a `.env` file.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd srd-proxy
   ```

2. Install the dependencies:

   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file:

   ```
   cp .env.example .env
   ```

4. Update the `.env` file with your backend host URL:

   ```
   BACKEND_URL=http://your-backend-url.com
   ```

### Running the Server

To start the server, run:

```
npm start
```

The server will be running on `http://localhost:8080` by default.

### Usage

You can send requests to the proxy server, and it will forward them to the specified backend URL. The responses will be wrapped in the following format:

```json
{
  "success": true,
  "data": { ...response from backend... },
  "correlationId": "123-random"
}
```

