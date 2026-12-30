// Eight short lessons, then six more in 1-next-steps.js. SQL has its own course because it asks questions of tables instead of giving steps,
// so it can't follow the lessons the other languages share. "start" is what the exercise editor begins with.
{
const PARTS = String.raw`CREATE TABLE part (id INTEGER PRIMARY KEY, name TEXT, kind TEXT, qty INTEGER, price REAL);
INSERT INTO part (name, kind, qty, price) VALUES
  ('Red LED', 'light', 40, 0.10), ('Blue LED', 'light', 5, 0.15),
  ('ESP32', 'board', 3, 6.50), ('Uno R3', 'board', 2, 27.60),
  ('Button', 'input', 12, 0.25), ('Knob', 'input', 0, 1.20);`;
const SHOP = String.raw`CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE sale (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customer(id), item TEXT, total REAL);
INSERT INTO customer VALUES (1, 'Ana'), (2, 'Ben'), (3, 'Cy');
INSERT INTO sale VALUES (10, 1, 'ESP32', 6.50), (11, 1, 'Knob', 1.20), (12, 2, 'Uno R3', 27.60);`;
const go = "\n\n-- Write your answer below, then press Run\n";
ENTRIES.push(
{
  id: "sql-first", lesson: 1, title: "Ask Your First Question", tags: ["select", "from", "table", "query", "beginner"],
  sum: "A database keeps data in tables. SELECT shows the columns you ask for.",
  steps: [
    "A table has columns (name, price) and rows (one for each part).",
    "The first two statements only make a small table to practice on. Lesson 7 explains them.",
    "SELECT name, price FROM part; means: show these two columns from the table called part.",
    "* means every column.",
    "Every statement ends with a semicolon.",
  ],
  syn: [["SELECT name, price FROM part;", "Two columns."], ["SELECT * FROM part;", "All columns."], ["SELECT qty * price AS value", "Calculate a new column and name it."], ["SELECT DISTINCT kind", "Each different value once."], ["-- note", "Comment."]],
  code: PARTS + String.raw`

SELECT name, price FROM part;

SELECT name, qty * price AS value FROM part;`,
  start: PARTS + go,
  task: "Show the name and quantity of every part.",
  solution: PARTS + String.raw`

SELECT name, qty FROM part;`,
  gotchas: ["Capitals don't matter for SQL words. Writing them in capitals just makes them easy to spot.", "Text goes in single quotes: 'Red LED'. Double quotes are for column names."],
  docs: [["SQLite: SELECT", "https://sqlite.org/lang_select.html"], ["PostgreSQL tutorial: querying a table", "https://www.postgresql.org/docs/current/tutorial-select.html"]], ref: [["sql-select", "SELECT, WHERE, ORDER BY"]],
},
{
  id: "sql-where", lesson: 2, title: "Keep Only Some Rows", tags: ["where", "and", "or", "like", "in", "filter", "beginner"],
  sum: "WHERE keeps the rows that pass a test.",
  steps: [
    "Put WHERE after the table name, then a condition such as price < 1.",
    "Equal is a single =, not ==.",
    "Join conditions with AND, OR and NOT.",
    "IN checks a list. LIKE matches part of a text, where % stands for anything.",
  ],
  syn: [["WHERE price < 1", "Compare: = <> < <= > >="], ["WHERE kind = 'board'", "Text in single quotes."], ["WHERE qty > 0 AND price < 1", "Both must be true."], ["WHERE kind IN ('light', 'input')", "Any of these."], ["WHERE price BETWEEN 1 AND 10", "Both ends included."], ["WHERE name LIKE '%LED'", "Ends with LED."]],
  code: PARTS + String.raw`

SELECT name, price FROM part WHERE price < 1;

SELECT name FROM part WHERE kind = 'board' AND qty > 2;

SELECT name FROM part WHERE name LIKE '%LED';`,
  start: PARTS + go,
  task: "Show the name of every part that's out of stock (qty is 0).",
  solution: PARTS + String.raw`

SELECT name FROM part WHERE qty = 0;`,
  gotchas: ["AND is done before OR. Use parentheses when you mix them.", "<> means not equal. != works in most databases too."],
  docs: [["PostgreSQL: comparisons", "https://www.postgresql.org/docs/current/functions-comparison.html"]], ref: [["sql-select", "SELECT, WHERE, ORDER BY"]],
},
{
  id: "sql-order", lesson: 3, title: "Sort and Limit", tags: ["order by", "limit", "desc", "top", "beginner"],
  sum: "Put rows in order and take the first few.",
  steps: [
    "ORDER BY price sorts from small to large. Add DESC for large to small.",
    "Sort by two columns to settle ties: ORDER BY kind, price.",
    "LIMIT 3 keeps the first three rows.",
    "The order of the parts is fixed: SELECT, FROM, WHERE, ORDER BY, LIMIT.",
  ],
  syn: [["ORDER BY price", "Smallest first."], ["ORDER BY price DESC", "Largest first."], ["ORDER BY kind, name", "By kind, then by name."], ["LIMIT 3", "The first three rows."]],
  code: PARTS + String.raw`

SELECT name, price FROM part ORDER BY price DESC LIMIT 3;

SELECT kind, name FROM part WHERE qty > 0 ORDER BY kind, name;`,
  start: PARTS + go,
  task: "Show the name and quantity of the two parts you have the most of.",
  solution: PARTS + String.raw`

SELECT name, qty FROM part ORDER BY qty DESC LIMIT 2;`,
  gotchas: ["Without ORDER BY, rows can come back in any order, even if it looks sorted today.", "SQL Server writes SELECT TOP 3 instead of LIMIT 3."],
  docs: [["PostgreSQL: sorting rows", "https://www.postgresql.org/docs/current/queries-order.html"]], ref: [["sql-select", "SELECT, WHERE, ORDER BY"]],
},
{
  id: "sql-groups", lesson: 4, title: "Count and Add Up", tags: ["count", "sum", "avg", "group by", "having", "beginner"],
  sum: "Turn many rows into one answer, or one answer for each group.",
  steps: [
    "COUNT(*) counts rows. SUM, AVG, MIN and MAX work on a column.",
    "GROUP BY kind gives one result row for each kind.",
    "Every column you select must be in GROUP BY or inside COUNT, SUM and so on.",
    "HAVING keeps only some groups. WHERE keeps only some rows, before grouping.",
  ],
  syn: [["COUNT(*)", "How many rows."], ["SUM(qty), AVG(price)", "Total, average."], ["MIN(price), MAX(price)", "Smallest, largest."], ["GROUP BY kind", "One row for each kind."], ["HAVING COUNT(*) > 1", "Only groups with more than one."], ["ROUND(x, 2)", "Two decimals."]],
  code: PARTS + String.raw`

SELECT COUNT(*) AS parts, SUM(qty) AS pieces FROM part;

SELECT kind, COUNT(*) AS parts, ROUND(AVG(price), 2) AS average
FROM part
GROUP BY kind
ORDER BY average;`,
  start: PARTS + go,
  task: "For each kind, show how many pieces you have in total, largest first.",
  solution: PARTS + String.raw`

SELECT kind, SUM(qty) AS pieces
FROM part
GROUP BY kind
ORDER BY pieces DESC;`,
  gotchas: ["If you forget GROUP BY, SQLite quietly shows one row with a value from anywhere. PostgreSQL gives an error."],
  docs: [["PostgreSQL tutorial: aggregates", "https://www.postgresql.org/docs/current/tutorial-agg.html"]], ref: [["sql-group", "GROUP BY & Aggregates"]],
},
{
  id: "sql-join", lesson: 5, title: "Combine Two Tables", tags: ["join", "left join", "on", "key", "beginner"],
  sum: "Tables point to each other with id numbers. JOIN puts the matching rows side by side.",
  steps: [
    "Each customer has an id. Each sale stores that number in customer_id.",
    "JOIN sale ON sale.customer_id = customer.id says how the rows match.",
    "Give tables short names to type less: customer c. Then write c.name.",
    "A plain JOIN drops customers with no sales. LEFT JOIN keeps them.",
  ],
  syn: [["FROM customer c JOIN sale s ON s.customer_id = c.id", "Only rows that match."], ["LEFT JOIN", "Also customers with no sale."], ["c.name, s.total", "Say which table a column is from."], ["COUNT(s.id)", "Count the matches; 0 when there are none."]],
  code: SHOP + String.raw`

SELECT c.name, s.item, s.total
FROM customer c JOIN sale s ON s.customer_id = c.id
ORDER BY s.id;

SELECT c.name, COUNT(s.id) AS sales
FROM customer c LEFT JOIN sale s ON s.customer_id = c.id
GROUP BY c.id
ORDER BY c.name;`,
  start: SHOP + go,
  task: "Show who bought the Uno R3.",
  solution: SHOP + String.raw`

SELECT c.name
FROM customer c JOIN sale s ON s.customer_id = c.id
WHERE s.item = 'Uno R3';`,
  gotchas: ["Forget the ON part and every customer is paired with every sale.", "After a LEFT JOIN, use COUNT(s.id), not COUNT(*). COUNT(*) would give Cy 1 sale."],
  docs: [["PostgreSQL tutorial: joins", "https://www.postgresql.org/docs/current/tutorial-join.html"]], ref: [["sql-joins", "Joins"]],
},
{
  id: "sql-missing", lesson: 6, title: "Missing Values and Labels", tags: ["null", "coalesce", "case", "when", "beginner"],
  sum: "NULL means no value. CASE turns values into labels.",
  steps: [
    "NULL isn't zero or an empty text. It means nobody filled it in.",
    "Test for it with IS NULL. = NULL never matches.",
    "COALESCE(note, 'none') shows 'none' where the note is missing.",
    "CASE WHEN ... THEN ... ELSE ... END is SQL's if.",
  ],
  syn: [["WHERE note IS NULL", "Missing."], ["WHERE note IS NOT NULL", "Filled in."], ["COALESCE(note, 'none')", "Use this instead of a missing value."], ["CASE WHEN temp >= 25 THEN 'hot' ELSE 'ok' END", "Choose a label."]],
  code: String.raw`CREATE TABLE reading (day TEXT, temp REAL, note TEXT);
INSERT INTO reading VALUES ('Mon', 18.5, NULL), ('Tue', 22.0, 'sunny'), ('Wed', NULL, 'sensor off'), ('Thu', 26.5, NULL);

SELECT day, COALESCE(note, 'none') AS note FROM reading;

SELECT day,
       CASE WHEN temp IS NULL THEN 'missing'
            WHEN temp >= 25 THEN 'hot'
            WHEN temp >= 20 THEN 'ok'
            ELSE 'cold' END AS label
FROM reading;

SELECT COUNT(*) AS days, COUNT(temp) AS measured, ROUND(AVG(temp), 1) AS average FROM reading;`,
  start: String.raw`CREATE TABLE reading (day TEXT, temp REAL, note TEXT);
INSERT INTO reading VALUES ('Mon', 18.5, NULL), ('Tue', 22.0, 'sunny'), ('Wed', NULL, 'sensor off'), ('Thu', 26.5, NULL);` + go,
  task: "Show the day and temperature of every day that has a temperature.",
  solution: String.raw`CREATE TABLE reading (day TEXT, temp REAL, note TEXT);
INSERT INTO reading VALUES ('Mon', 18.5, NULL), ('Tue', 22.0, 'sunny'), ('Wed', NULL, 'sensor off'), ('Thu', 26.5, NULL);

SELECT day, temp FROM reading WHERE temp IS NOT NULL;`,
  gotchas: ["AVG and COUNT(temp) skip missing values. COUNT(*) counts every row.", "Check for NULL first in a CASE. Otherwise a missing value falls through to ELSE."],
  docs: [["PostgreSQL: conditional expressions", "https://www.postgresql.org/docs/current/functions-conditional.html"]], ref: [["sql-case-null", "NULL, CASE, Text & Dates"]],
},
{
  id: "sql-change", lesson: 7, title: "Make and Change Tables", tags: ["create table", "insert", "update", "delete", "beginner"],
  sum: "Create a table, then add, change and delete rows.",
  steps: [
    "CREATE TABLE lists the columns and their types: INTEGER, REAL for decimals, TEXT.",
    "id INTEGER PRIMARY KEY gives every row its own number.",
    "INSERT INTO adds rows, UPDATE changes them, DELETE removes them.",
    "Before an UPDATE or DELETE, run a SELECT with the same WHERE to see which rows you'll hit.",
  ],
  syn: [["CREATE TABLE plant (id INTEGER PRIMARY KEY, name TEXT NOT NULL)", "Make a table. NOT NULL: can't be empty."], ["INSERT INTO plant (name) VALUES ('Fern')", "Add a row."], ["UPDATE plant SET name = 'Ivy' WHERE id = 1", "Change it."], ["DELETE FROM plant WHERE id = 1", "Remove it."], ["BEGIN; ... COMMIT;", "Do several changes together. ROLLBACK undoes them."]],
  code: String.raw`CREATE TABLE plant (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  water_days INTEGER DEFAULT 7
);

INSERT INTO plant (name, water_days) VALUES ('Fern', 3), ('Cactus', 30);
INSERT INTO plant (name) VALUES ('Ivy');

UPDATE plant SET water_days = 4 WHERE name = 'Fern';
DELETE FROM plant WHERE name = 'Cactus';

SELECT * FROM plant;`,
  start: String.raw`CREATE TABLE plant (id INTEGER PRIMARY KEY, name TEXT NOT NULL, water_days INTEGER DEFAULT 7);
INSERT INTO plant (name, water_days) VALUES ('Fern', 3), ('Cactus', 30);` + go,
  task: "Add a plant called Mint that needs water every 2 days, then show the whole table.",
  solution: String.raw`CREATE TABLE plant (id INTEGER PRIMARY KEY, name TEXT NOT NULL, water_days INTEGER DEFAULT 7);
INSERT INTO plant (name, water_days) VALUES ('Fern', 3), ('Cactus', 30);

INSERT INTO plant (name, water_days) VALUES ('Mint', 2);
SELECT * FROM plant;`,
  gotchas: ["UPDATE or DELETE without WHERE changes every row. There's no undo unless you started with BEGIN.", "Never build SQL by gluing user input into the text. Use your language's placeholders, or strangers can run their own SQL."],
  docs: [["SQLite: CREATE TABLE", "https://sqlite.org/lang_createtable.html"], ["PostgreSQL tutorial: updates", "https://www.postgresql.org/docs/current/tutorial-update.html"]], ref: [["sql-write", "INSERT, UPDATE, DELETE, Upsert"], ["sql-tables", "Create & Change Tables"]],
},
{
  id: "sql-project", lesson: 8, title: "Project: Shop Report", tags: ["project", "practice", "beginner"],
  sum: "Use lessons 1 to 7 to answer real questions about a small shop.",
  steps: [
    "Say the question in words first: how much did each customer spend, and are they a regular?",
    "Start with the JOIN and look at the rows. Then add GROUP BY, then the label.",
    "Run it after every change. It's much easier to find a mistake that way.",
  ],
  code: SHOP + String.raw`

SELECT c.name,
       COUNT(s.id) AS sales,
       COALESCE(SUM(s.total), 0) AS spent,
       CASE WHEN COUNT(s.id) >= 2 THEN 'regular'
            WHEN COUNT(s.id) = 1 THEN 'new'
            ELSE 'no sales yet' END AS label
FROM customer c LEFT JOIN sale s ON s.customer_id = c.id
GROUP BY c.id
ORDER BY spent DESC;`,
  start: SHOP + go,
  task: "Show the average sale and the largest sale of the whole shop, both rounded to 2 decimals.",
  solution: SHOP + String.raw`

SELECT ROUND(AVG(total), 2) AS average, ROUND(MAX(total), 2) AS largest FROM sale;`,
  gotchas: ["For real money, many databases have a NUMERIC or DECIMAL type that doesn't round. REAL can be off by a tiny amount."],
  docs: [["SQLBolt: more exercises", "https://sqlbolt.com/"], ["PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html"]], ref: [["sql-cte", "Subqueries & WITH"], ["sql-window", "Window Functions"]],
});
}
