# RESTful Notes API

A RESTful CRUD API for managing notes built with **Node.js**, **Express**, and in-memory array storage.

## Setup & Run
1. Install dependencies: `npm install`
2. Start the server: `npm start`

## API Endpoints
- `GET /notes` — Get all notes
- `GET /notes/:id` — Get a specific note by ID
- `POST /notes` — Create a new note (`{ "title": "...", "content": "..." }`)
- `PUT /notes/:id` — Update an existing note by ID
- `DELETE /notes/:id` — Delete a note by ID
