// Next steps: lessons 9 to 14. Bigger questions, and databases that are safe to change.
{
const SHOP = String.raw`CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE sale (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customer(id), day TEXT, item TEXT, total REAL);
INSERT INTO customer VALUES (1, 'Ana'), (2, 'Ben'), (3, 'Cy');
INSERT INTO sale (customer_id, day, item, total) VALUES
  (1, '2026-01-05', 'ESP32', 6.50), (2, '2026-01-20', 'Uno R3', 27.60), (1, '2026-02-03', 'Knob', 1.20),
  (2, '2026-02-10', 'Red LED', 2.00), (1, '2026-02-21', 'Uno R3', 27.60);`;
const go = "\n\n-- Write your answer below, then press Run\n";
ENTRIES.push(
{
  id: "sql-case", lesson: 9, part: "Next steps", title: "Text, Dates & CASE", tags: ["case", "strftime", "upper", "substr", "date"],
  sum: "Label rows with a condition, tidy up text, and group by month.",
  steps: [
    "CASE WHEN test THEN result ... ELSE result END works like if. Use it anywhere you could put a column.",
    "|| joins text. UPPER, LOWER, LENGTH and SUBSTR work on it.",
    "Store dates as '2026-02-03' (year-month-day). In that order they sort and compare correctly even as text.",
    "strftime('%Y-%m', day) takes just the year and month, which is what you need to group by month.",
  ],
  syn: [["CASE WHEN total > 10 THEN 'big' ELSE 'small' END AS size", "A label for each row."], ["name || ': ' || item", "Join text."], ["UPPER(name), LENGTH(name)", "Capitals, number of characters."], ["SUBSTR(name, 1, 3)", "First 3 characters."], ["strftime('%Y-%m', day)", "Year and month (SQLite)."], ["WHERE day >= '2026-02-01'", "From February 1 on."], ["DATE('now', '-7 days')", "A week ago (SQLite)."]],
  code: SHOP + String.raw`

SELECT day, UPPER(item) AS item,
       CASE WHEN total >= 10 THEN 'big' ELSE 'small' END AS size
FROM sale
WHERE day >= '2026-02-01'
ORDER BY day;

SELECT strftime('%Y-%m', day) AS month,
       COUNT(*) AS sales,
       ROUND(SUM(total), 2) AS total
FROM sale
GROUP BY month
ORDER BY month;`,
  start: SHOP + go,
  task: "Show each item and its total, with a column called price_label: 'cheap' below 5, 'normal' below 20, and 'expensive' from 20 up.",
  solution: SHOP + String.raw`

SELECT item, total,
       CASE WHEN total < 5 THEN 'cheap'
            WHEN total < 20 THEN 'normal'
            ELSE 'expensive' END AS price_label
FROM sale
ORDER BY total;`,
  gotchas: ["CASE uses the first match, so the order of the WHENs matters.", "Date functions differ in every database. PostgreSQL uses to_char(day, 'YYYY-MM') and MySQL DATE_FORMAT(day, '%Y-%m').", "In MySQL, || means OR by default. Use CONCAT there."],
  docs: [["SQLite: date and time functions", "https://sqlite.org/lang_datefunc.html"], ["PostgreSQL: conditional expressions", "https://www.postgresql.org/docs/current/functions-conditional.html"]], ref: [["sql-case-null", "NULL, CASE, Text & Dates"]],
},
{
  id: "sql-subquery", lesson: 10, title: "Questions Inside Questions", tags: ["subquery", "in", "exists", "scalar", "not exists"],
  sum: "Use the answer to one query inside another.",
  steps: [
    "A SELECT in round brackets that gives a single value can go anywhere a number can: WHERE total > (SELECT AVG(total) FROM sale).",
    "IN (SELECT ...) checks whether a value is in a list that another query makes.",
    "EXISTS (SELECT 1 ...) is true when the inner query finds at least one row. It can look at the outer row, such as c.id.",
    "Write and run the inner query on its own first.",
  ],
  syn: [["WHERE total > (SELECT AVG(total) FROM sale)", "Compare with one value."], ["WHERE id IN (SELECT customer_id FROM sale)", "Is it in this list?"], ["WHERE EXISTS (SELECT 1 FROM sale s WHERE s.customer_id = c.id)", "Is there at least one?"], ["WHERE NOT EXISTS (...)", "Are there none?"]],
  code: SHOP + String.raw`

-- sales above the average
SELECT item, total
FROM sale
WHERE total > (SELECT AVG(total) FROM sale);

-- customers who ever bought an Uno
SELECT name
FROM customer
WHERE id IN (SELECT customer_id FROM sale WHERE item = 'Uno R3');

-- customers who never bought anything
SELECT name
FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM sale s WHERE s.customer_id = c.id);`,
  start: SHOP + go,
  task: "Show the item, day and total of the most expensive sale or sales.",
  solution: SHOP + String.raw`

SELECT item, day, total
FROM sale
WHERE total = (SELECT MAX(total) FROM sale);`,
  gotchas: ["NOT IN gives no rows at all if the inner list contains a NULL. NOT EXISTS doesn't have that problem.", "After =, the inner query must give one value. SQLite quietly uses the first row if there are more; most other databases stop with an error."],
  docs: [["PostgreSQL: subquery expressions", "https://www.postgresql.org/docs/current/functions-subquery.html"], ["SQLite: expressions", "https://sqlite.org/lang_expr.html"]], ref: [["sql-cte", "Subqueries & WITH"]],
},
{
  id: "sql-with", lesson: 11, title: "WITH: One Step at a Time", tags: ["with", "cte", "common table expression", "step"],
  sum: "Give a query a name, then use it like a table. Long questions become a list of small ones.",
  steps: [
    "WITH spent AS (SELECT ...) names the result spent. The query after it can use spent as if it were a table.",
    "It exists only for that one statement. Nothing is saved.",
    "Separate several steps with commas. Each can use the ones before it.",
    "To check a step, change the last query to SELECT * FROM that step.",
  ],
  syn: [["WITH a AS (SELECT ...) SELECT ... FROM a", "One named step."], ["WITH a AS (...), b AS (... FROM a ...)", "Two; the second uses the first."], ["SELECT * FROM a", "Look at a step while you build."]],
  code: SHOP + String.raw`

WITH spent AS (
  SELECT customer_id, SUM(total) AS total
  FROM sale
  GROUP BY customer_id
),
typical AS (
  SELECT AVG(total) AS average FROM spent
)
SELECT c.name,
       ROUND(spent.total, 2) AS spent,
       CASE WHEN spent.total > typical.average THEN 'above' ELSE 'below' END AS compared
FROM spent
JOIN customer c ON c.id = spent.customer_id
CROSS JOIN typical
ORDER BY spent.total DESC;`,
  start: SHOP + go,
  task: "Using WITH, first work out the total for each month, then show only the month with the highest total.",
  solution: SHOP + String.raw`

WITH monthly AS (
  SELECT strftime('%Y-%m', day) AS month, SUM(total) AS total
  FROM sale
  GROUP BY month
)
SELECT month, ROUND(total, 2) AS total
FROM monthly
ORDER BY total DESC
LIMIT 1;`,
  gotchas: ["There's no comma after the last step, just before the final SELECT.", "CROSS JOIN pairs every row with every row. It's safe here only because typical has a single row."],
  docs: [["PostgreSQL: WITH queries", "https://www.postgresql.org/docs/current/queries-with.html"], ["SQLite: WITH", "https://sqlite.org/lang_with.html"]], ref: [["sql-cte", "Subqueries & WITH"]],
},
{
  id: "sql-window", lesson: 12, title: "Window Functions", tags: ["over", "partition by", "rank", "running total", "lag"],
  sum: "Rank rows, add running totals and compare with the row before, while keeping every row.",
  steps: [
    "GROUP BY squeezes rows together. A window function adds a column and keeps them all.",
    "OVER says which rows to look at. PARTITION BY customer_id means each customer separately.",
    "ORDER BY inside OVER sets the order: for a running total, by day.",
    "To keep only the top row of each group, number them in a WITH step, then filter on that number.",
  ],
  syn: [["SUM(total) OVER (ORDER BY day)", "Running total."], ["ROW_NUMBER() OVER (PARTITION BY c ORDER BY total DESC)", "1, 2, 3 within each c."], ["RANK() OVER (ORDER BY total DESC)", "Like that, but ties share a number."], ["LAG(total) OVER (ORDER BY day)", "The value from the row before."], ["AVG(total) OVER ()", "The average of everything, on every row."]],
  code: SHOP + String.raw`

SELECT day, item, total,
       ROUND(SUM(total) OVER (ORDER BY day), 2) AS running
FROM sale
ORDER BY day;

-- the biggest sale of each customer
WITH numbered AS (
  SELECT customer_id, item, total,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS place
  FROM sale
)
SELECT c.name, n.item, n.total
FROM numbered n JOIN customer c ON c.id = n.customer_id
WHERE n.place = 1
ORDER BY c.name;`,
  start: SHOP + go,
  task: "Show every sale with its day, total, and its rank by total, with the most expensive first.",
  solution: SHOP + String.raw`

SELECT day, total,
       RANK() OVER (ORDER BY total DESC) AS place
FROM sale
ORDER BY place, day;`,
  gotchas: ["You can't use a window function in WHERE. Put it in a WITH step and filter in the next one.", "Rows with the same day get the same running total. Add a second column to ORDER BY, such as id, to separate them."],
  docs: [["PostgreSQL tutorial: window functions", "https://www.postgresql.org/docs/current/tutorial-window.html"], ["SQLite: window functions", "https://sqlite.org/windowfunctions.html"]], ref: [["sql-window", "Window Functions"]],
},
{
  id: "sql-design", lesson: 13, title: "Design & Protect Your Data", tags: ["foreign key", "constraint", "transaction", "index", "many to many"],
  sum: "Split data into tables that fit together, stop bad rows from getting in, and make changes you can undo.",
  steps: [
    "Store each fact once. A customer's name goes in customer, and other tables point to it by id.",
    "When both sides can have many (a student takes many classes, a class has many students), add a third table with one row for each pair.",
    "NOT NULL, UNIQUE and CHECK make the database refuse bad rows. REFERENCES refuses an id that doesn't exist.",
    "BEGIN starts a set of changes that belong together. COMMIT keeps them all; ROLLBACK undoes them all.",
    "CREATE INDEX makes searching by a column faster, at the cost of slightly slower writes.",
  ],
  syn: [["email TEXT NOT NULL UNIQUE", "Must be filled in, no repeats."], ["age INTEGER CHECK (age >= 0)", "Must pass a test."], ["student_id INTEGER REFERENCES student(id)", "Must exist in student."], ["PRIMARY KEY (student_id, class_id)", "Each pair only once."], ["BEGIN; ... COMMIT;", "Keep all the changes."], ["BEGIN; ... ROLLBACK;", "Undo all of them."], ["CREATE INDEX sale_day ON sale(day);", "Faster search by day."]],
  code: String.raw`CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE class (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE);
CREATE TABLE enrolled (
  student_id INTEGER NOT NULL REFERENCES student(id),
  class_id INTEGER NOT NULL REFERENCES class(id),
  grade INTEGER CHECK (grade BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, class_id)
);
CREATE INDEX enrolled_class ON enrolled(class_id);

INSERT INTO student VALUES (1, 'Ana'), (2, 'Ben');
INSERT INTO class VALUES (1, 'Circuits'), (2, 'Statistics');
INSERT INTO enrolled VALUES (1, 1, 91), (1, 2, 84), (2, 1, 78);

SELECT s.name, c.title, e.grade
FROM enrolled e
JOIN student s ON s.id = e.student_id
JOIN class c ON c.id = e.class_id
ORDER BY s.name, c.title;

BEGIN;
DELETE FROM enrolled;
SELECT COUNT(*) AS after_delete FROM enrolled;
ROLLBACK;
SELECT COUNT(*) AS after_rollback FROM enrolled;`,
  task: "Make a table called book with an id, a title that can't be empty, and a number of pages that must be above 0. Add two books and show them.",
  solution: String.raw`CREATE TABLE book (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  pages INTEGER CHECK (pages > 0)
);
INSERT INTO book (title, pages) VALUES ('Dune', 412), ('Emma', 474);
SELECT * FROM book;`,
  gotchas: ["SQLite ignores REFERENCES unless you run PRAGMA foreign_keys = ON; in each connection. The editor on this page does that for you.", "SQLite lets you put text in an INTEGER column. Add STRICT after the closing bracket of CREATE TABLE to stop that.", "Don't add an index to every column. Add one when a real query is slow."],
  docs: [["PostgreSQL: constraints", "https://www.postgresql.org/docs/current/ddl-constraints.html"], ["SQLite: foreign keys", "https://sqlite.org/foreignkeys.html"], ["Use The Index, Luke: how indexes work", "https://use-the-index-luke.com/"]], ref: [["sql-tables", "Create & Change Tables"], ["sql-transactions", "Transactions"], ["sql-indexes", "Indexes & Slow Queries"]],
},
{
  id: "sql-project2", lesson: 14, title: "Project: Monthly Report", tags: ["project", "practice", "with", "window", "report"],
  sum: "Use lessons 9 to 13 for a report a shop owner would actually ask for.",
  steps: [
    "The question: for each month, how much did we sell, how does that compare with the month before, and who was the best customer?",
    "Step 1, monthly: add up the sales of each month.",
    "Step 2, per_customer: add up each customer's sales in each month, and number them from highest to lowest.",
    "Final step: join both, keep only place 1, and use LAG for the change.",
    "Run each step on its own before you put them together.",
  ],
  code: SHOP + String.raw`

WITH monthly AS (
  SELECT strftime('%Y-%m', day) AS month, COUNT(*) AS sales, SUM(total) AS total
  FROM sale
  GROUP BY month
),
per_customer AS (
  SELECT strftime('%Y-%m', day) AS month, customer_id,
         ROW_NUMBER() OVER (PARTITION BY strftime('%Y-%m', day) ORDER BY SUM(total) DESC) AS place
  FROM sale
  GROUP BY month, customer_id
)
SELECT m.month, m.sales,
       ROUND(m.total, 2) AS total,
       ROUND(m.total - LAG(m.total) OVER (ORDER BY m.month), 2) AS change,
       c.name AS best_customer
FROM monthly m
JOIN per_customer p ON p.month = m.month AND p.place = 1
JOIN customer c ON c.id = p.customer_id
ORDER BY m.month;`,
  start: SHOP + go,
  task: "For each customer, including the ones who bought nothing, show the number of sales and the day of the last one ('never' if there is none).",
  solution: SHOP + String.raw`

SELECT c.name,
       COUNT(s.id) AS sales,
       COALESCE(MAX(s.day), 'never') AS last_sale
FROM customer c LEFT JOIN sale s ON s.customer_id = c.id
GROUP BY c.id
ORDER BY c.name;`,
  gotchas: ["The first month has nothing before it, so its change is NULL. That's correct: 0 would mean nothing changed.", "A month without any sales doesn't show up at all. Reports that need every month use a table of months."],
  docs: [["PostgreSQL exercises", "https://pgexercises.com/"], ["SQLite: window functions", "https://sqlite.org/windowfunctions.html"]], ref: [["sql-window", "Window Functions"], ["sql-cte", "Subqueries & WITH"]],
});
}
