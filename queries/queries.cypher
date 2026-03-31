// Create users
CREATE (alice:User {id: 'user1', name: 'Alice'})
CREATE (bob:User {id: 'user2', name: 'Bob'})
CREATE (carol:User {id: 'user3', name: 'Carol'})
CREATE (david:User {id: 'user4', name: 'David'})
CREATE (eve:User {id: 'user5', name: 'Eve'});

// Create friendships
MATCH (alice:User {id: 'user1'}), (bob:User {id: 'user2'})
CREATE (alice)-[:KNOWS]-(bob);

MATCH (bob:User {id: 'user2'}), (carol:User {id: 'user3'})
CREATE (bob)-[:KNOWS]-(carol);

MATCH (carol:User {id: 'user3'}), (david:User {id: 'user4'})
CREATE (carol)-[:KNOWS]-(david);

MATCH (david:User {id: 'user4'}), (eve:User {id: 'user5'})
CREATE (david)-[:KNOWS]-(eve);

// Get recommendations for Alice (find friends of friends)
MATCH (alice:User {id: 'user1'})-[:KNOWS]-(friend:User)
MATCH (friend)-[:KNOWS]-(recommendedFriend:User)
WHERE NOT (alice)-[:KNOWS]-(recommendedFriend)
RETURN DISTINCT recommendedFriend.name as recommended, COUNT(*) as mutualFriends
ORDER BY mutualFriends DESC;

// Get all mutual friends between two users
MATCH (user1:User {id: 'user1'})-[:KNOWS]-(mutual:User)-[:KNOWS]-(user2:User {id: 'user5'})
RETURN mutual.name as mutualFriend;
