//Student Name: Abdullah Joumani
//Student ID: 101309229
const { Client } = require('pg');
const prompt = require('prompt-sync')({ sigint: true });

//postgres configuration to have a connection
const client = new Client({
  user: 'postgres',   
  host: 'localhost',
  database: 'As3',
  password: 'J2005', 
  port: 5432,
});

// this function will connect to postgres
async function main() {
  try {
    await client.connect();
    console.log("connected to postgres successfully");
// this will run the create, read, update, and delete functions
    while (true) {
      console.log("\nWhat do you want to do?");
      console.log("1) View all students");
      console.log("2) Add a student");
      console.log("3) Update a student’s email");
      console.log("4) Delete a student");
      console.log("5) exit");
      const choice = prompt("Choose from the above a number ");
      if (choice === '1') await getAllStudents();
      else if (choice === '2') await handleAddStudent();
      else if (choice === '3') await handleUpdateEmail();
      else if (choice === '4') await handleDeleteStudent();
      else if (choice === '5') break;
      else console.log("Wrong number choosen, please try again and choose a number 1, 2, 3, 4, or 5 ");
    }
  } catch (err) {
    console.error("error:", err);
  } finally {
    await client.end();
  }
}

// these are the CRUD (Create, Read, Update, Delete) operations
// this will list all the students 
async function getAllStudents() {
  const res = await client.query('SELECT * FROM students ORDER BY student_id');
  console.log("\n All students listed:");
  console.table(res.rows);
}
// this will add a student choosen from the user
async function handleAddStudent() {
  const first = prompt("What is the first name of the student? ");
  const last = prompt("What is the last name of the student ? ");
  const email = prompt("What is the email of the student? ");
  const date = prompt("When was the student enrolled? please use the following format (YYYY-MM-DD) ");
  const res = await client.query(
    'INSERT INTO students (first_name, last_name, email, enrollment_date) VALUES ($1, $2, $3, $4) RETURNING *',
    [first, last, email, date]
  );
  console.table(res.rows);
}
// this will update a studen's email 
async function handleUpdateEmail() {
  const id = prompt("Which student do you want to update their email? type their ID ");
  const newEmail = prompt("To what email you want to change? ");
  const res = await client.query(
    'UPDATE students SET email = $1 WHERE student_id = $2 RETURNING *',
    [newEmail, id]
  );
  console.table(res.rows);
}
// this will delete a studen choosen from the user
async function handleDeleteStudent() {
  const id = prompt("What is the student's ID that you want to delete? ");
  const res = await client.query(
    'DELETE FROM students WHERE student_id = $1 RETURNING *',
    [id]
  );
  console.table(res.rows);
}

main();