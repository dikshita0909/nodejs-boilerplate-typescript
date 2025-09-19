# Boilerplate Setup Guide

## Getting Started

Follow these steps to clone the repository, install dependencies, and run the project.

### Prerequisites
Ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [Git](https://git-scm.com/)
- [TypeScript](https://www.typescriptlang.org/) (Globally installed: `npm install -g typescript`)
- [Nodemon](https://nodemon.io/) (For live reloading: `npm install -g nodemon`) (optional)

## Installation

### 1. Clone the Repository
```sh
git clone <repository_url>
cd <repository_name>
```

### 2. Install Dependencies
```sh
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory and copy the contents from `.env.example`. 
Modify the values as needed:

```sh
PORT=5000
MONGO_URL=your_mongodb_connection_string
```

### 4. Run the Project

#### Start Development Mode
To watch for changes and restart automatically, run:
```sh
npm run watch
```

#### Start API Server
To run the API server, use:
```sh
npm run api
```

## Additional Notes
- Ensure MongoDB is running before starting the server.
- If you face permission issues, try running commands with `sudo` (Linux/macOS users).
- Modify `.env` as per your environment configuration.



