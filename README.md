# Graph Friend Recommender

A friend recommendation system built with Neo4j graph database and Express.js backend. This system uses graph algorithms to recommend potential friends based on mutual connections.

## Features

- **Friend Recommendations**: Get personalized friend recommendations based on mutual connections
- **Friendship Management**: Create and manage friendship connections
- **Graph Analysis**: Leverages Neo4j for efficient graph traversal and analysis

## Project Structure

```
graph-friend-recommender/
├── backend/
│   ├── app.js           # Express server setup
│   ├── db.js            # Neo4j database connection
│   ├── routes.js        # API routes
│   └── package.json     # Dependencies
├── queries/
│   └── queries.cypher   # Cypher queries for Neo4j
├── README.md
└── .gitignore
```

## Prerequisites

- Node.js (v14+)
- Neo4j Database (v4.0+)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd graph-friend-recommender
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Configure environment variables:
```bash
# Create a .env file in the backend directory
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=your_password
PORT=3000
```

## Running the Application

Start the backend server:
```bash
cd backend
npm start
```

The API will be available at `http://localhost:3000`

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Get Friend Recommendations
```
GET /api/recommendations/:userId
```
Returns a list of recommended friends for the specified user.

**Response:**
```json
[
  {
    "id": "user3",
    "name": "Carol",
    "mutualFriends": 2
  }
]
```

### Create Friendship
```
POST /api/friends
Content-Type: application/json

{
  "userId1": "user1",
  "userId2": "user3"
}
```

## Setting Up Neo4j Database

1. Install Neo4j Desktop or use Neo4j Aura
2. Create a new database
3. Run the Cypher queries from `queries/queries.cypher` to set up sample data

## How It Works

The recommendation algorithm:
1. Finds all users that the target user is connected to (direct friends)
2. Finds friends of those friends (second-degree connections)
3. Excludes users already connected to the target user
4. Ranks potential friends by the number of mutual connections
5. Returns the top 10 recommendations

## License

ISC
