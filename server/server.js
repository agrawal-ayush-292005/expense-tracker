const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Expense Tracker Backend Running");
});
app.get("/transactions", async (req, res) => {

    try {

        const allTransactions = await pool.query(
            "SELECT * FROM transactions ORDER BY id DESC"
        );

        res.json(allTransactions.rows);

    } catch (err) {

        console.error(err.message);

    }

});



app.post("/transactions", async (req, res) => {

    try {

        const { title, amount, category } = req.body;

        const newTransaction = await pool.query(

            "INSERT INTO transactions(title, amount, category) VALUES($1, $2, $3) RETURNING *",

            [title, amount, category]

        );

        res.json(newTransaction.rows[0]);

    } catch (err) {

        console.error(err.message);

    }

});



app.delete("/transactions/:id", async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            "DELETE FROM transactions WHERE id = $1",
            [id]
        );

        res.json("Transaction Deleted");

    } catch (err) {

        console.error(err.message);

    }

});



app.put("/transactions/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const { title, amount, category } = req.body;

        await pool.query(

            "UPDATE transactions SET title=$1, amount=$2, category=$3 WHERE id=$4",

            [title, amount, category, id]

        );

        res.json("Transaction Updated");

    } catch (err) {

        console.error(err.message);

    }

});
app.get("/users", async (req, res) => {

    try {

        const users = await pool.query(
            "SELECT * FROM users ORDER BY id ASC"
        );

        res.json(users.rows);

    } catch (err) {

        console.error(err.message);

    }

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});