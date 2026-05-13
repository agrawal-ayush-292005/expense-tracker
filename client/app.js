const form = document.getElementById("expenseForm");

const expenseList = document.getElementById("expenseList");

const totalElement = document.getElementById("total");

const emptyMessage = document.getElementById("emptyMessage");

let total = 0;



// GET ALL TRANSACTIONS
async function getExpenses() {

    try {

        const response = await fetch(
            "http://localhost:5000/transactions"
        );

        const data = await response.json();

        expenseList.innerHTML = "";

        total = 0;


        // EMPTY MESSAGE
        if(data.length === 0){

            expenseList.innerHTML = `
                <p id="emptyMessage">
                    No transactions yet
                </p>
            `;

            totalElement.innerText = 0;

            return;
        }


        // LOOP THROUGH ALL EXPENSES
        data.forEach(expense => {

            // INCOME OR EXPENSE
            if(expense.type === "Income"){

                total += Number(expense.amount);

            }else{

                total -= Number(expense.amount);
            }


            // CREATE CARD
            expenseList.innerHTML += `

                <div class="expense-card">

                    <h3>
                        ${expense.title}
                    </h3>

                    <p>
                        Amount: ₹${expense.amount}
                    </p>

                    <p>
                        Category: ${expense.category}
                    </p>

                    <p>
                        Type: ${expense.type || "Expense"}
                    </p>

                    <p>
                        Date: ${expense.date || "No Date"}
                    </p>

                    <p>
                        Notes: ${expense.notes || "No Notes"}
                    </p>

                    <button onclick="deleteExpense(${expense.id})">

                        Delete

                    </button>

                </div>

            `;
        });


        // UPDATE TOTAL
        totalElement.innerText = total;

    } catch(err){

        console.log(err.message);

    }

}



// ADD TRANSACTION
form.addEventListener("submit", async (e) => {

    e.preventDefault();


    // GET VALUES
    const title = document.getElementById("title").value;

    const amount = document.getElementById("amount").value;

    const category = document.getElementById("category").value;

    const type = document.getElementById("type").value;

    const date = document.getElementById("date").value;

    const notes = document.getElementById("notes").value;


    try {

        // SEND TO BACKEND
        await fetch(
            "http://localhost:5000/transactions",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    title,
                    amount,
                    category,
                    type,
                    date,
                    notes

                })

            }
        );


        // RESET FORM
        form.reset();


        // RELOAD EXPENSES
        getExpenses();

    } catch(err){

        console.log(err.message);

    }

});



// DELETE EXPENSE
async function deleteExpense(id){

    try {

        await fetch(

            `http://localhost:5000/transactions/${id}`,

            {
                method: "DELETE"
            }

        );

        getExpenses();

    } catch(err){

        console.log(err.message);

    }

}



// LOAD DATA WHEN PAGE OPENS
getExpenses();