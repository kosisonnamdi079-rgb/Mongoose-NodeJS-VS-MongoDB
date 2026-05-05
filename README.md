# Mongoose & NodeJS with MongoDB

A simple RESTful API built with Node.js, Express, and Mongoose to demonstrate CRUD operations with MongoDB Atlas.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account and a cluster

## Installation

1. Clone the repository or download the source code.
2. Install the dependencies:
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the project root and add your MongoDB connection string:

```text
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/myDatabase?retryWrites=true&w=majority
PORT=3000
```

## Running the Application

Start the server using the npm script:

```bash
npm start
```
The server will start on `http://localhost:3000` (or the port specified in your `.env`).

## API Endpoints

The following endpoints are available under the `/api/person` prefix:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/multiple` | Seed the database with multiple people records. |
| `GET` | `/name/:name` | Find all people with a specific name. |
| `GET` | `/food/:food` | Find one person who likes a specific food. |
| `GET` | `/search/burritos` | Find people who like burritos (sorted, limited, and filtered). |
| `GET` | `/:id` | Find a person by their MongoDB Unique ID. |
| `PUT` | `/food/:id` | Add "hamburger" to a person's favorite foods by ID. |
| `PUT` | `/age/:name` | Update a person's age to 20 by their name. |
| `DELETE` | `/cleanup/marys` | Remove all people named "Mary". |
| `DELETE` | `/:id` | Delete a person by their ID. |

## Project Structure

- `app.js`: Application entry point and database connection setup.
- `controllers/`: Contains logic for database interactions and route handlers.
- `models/person.js`: Mongoose schema and model definition for the Person entity.