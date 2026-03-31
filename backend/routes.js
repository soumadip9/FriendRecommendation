const express = require('express');
const { session } = require('./db');
const router = express.Router();

const buildUserLookupClause = (alias, parameterName) => `
  WHERE ${alias}.id = $${parameterName}
     OR toLower(${alias}.name) = toLower($${parameterName})
`;

router.get('/users', async (req, res) => {
  const s = session();

  try {
    const result = await s.run(
      `MATCH (user:User)
       RETURN user
       ORDER BY user.name, user.id`
    );

    const users = result.records.map((record) => {
      const user = record.get('user').properties;
      return {
        id: user.id,
        name: user.name
      };
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await s.close();
  }
});

router.post('/users', async (req, res) => {
  const { id, name } = req.body;

  if (!id || !name) {
    return res.status(400).json({ error: 'id and name are required' });
  }

  const s = session();

  try {
    const result = await s.run(
      `MERGE (user:User {id: $id})
       SET user.name = $name
       RETURN user`,
      { id, name }
    );

    const user = result.records[0].get('user').properties;
    res.status(201).json({ id: user.id, name: user.name });
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await s.close();
  }
});

// Get recommended friends for a user
router.get('/recommendations/:userId', async (req, res) => {
  const { userId } = req.params;
  const s = session();

  try {
    const result = await s.run(
      `MATCH (u:User)
       ${buildUserLookupClause('u', 'value').trim()}
       MATCH (u)-[:KNOWS]-(friend:User)
       MATCH (friend)-[:KNOWS]-(recommendedFriend:User)
       WHERE NOT (u)-[:KNOWS]-(recommendedFriend)
       AND u <> recommendedFriend
       RETURN DISTINCT recommendedFriend, COUNT(*) as mutualFriends
       ORDER BY mutualFriends DESC
       LIMIT 10`,
      { value: userId }
    );

    const recommendations = result.records.map(record => ({
      id: record.get('recommendedFriend').properties.id,
      name: record.get('recommendedFriend').properties.name,
      mutualFriends: record.get('mutualFriends').toNumber()
    }));

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await s.close();
  }
});

// Create a friendship connection
router.post('/friends', async (req, res) => {
  const { userId1, userId2 } = req.body;

  if (!userId1 || !userId2) {
    return res.status(400).json({ error: 'userId1 and userId2 are required' });
  }

  const s = session();

  try {
    const result = await s.run(
      `MATCH (u1:User)
       ${buildUserLookupClause('u1', 'value1').trim()}
       MATCH (u2:User)
       ${buildUserLookupClause('u2', 'value2').trim()}
       MERGE (u1)-[:KNOWS]-(u2)
       RETURN u1, u2`,
      { value1: userId1, value2: userId2 }
    );

    if (result.records.length === 0) {
      return res.status(404).json({ error: 'Both users must exist before creating a friendship' });
    }

    res.json({ message: 'Friendship created' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await s.close();
  }
});

module.exports = router;
