require('dotenv').config();
const neo4j = require('neo4j-driver');

const uri = process.env.NEO4J_URI || 'bolt://localhost:7687';
const username = process.env.NEO4J_USER || process.env.NEO4J_USERNAME || 'neo4j';
const password = process.env.NEO4J_PASSWORD || 'password';
const database = process.env.NEO4J_DATABASE;

const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

const session = () => driver.session(database ? { database } : undefined);

const closeDriver = async () => {
  await driver.close();
};

module.exports = {
  driver,
  session,
  closeDriver
};
