// Lidhja me databazen RENTACAR1 (Windows Authentication, pa password)
const sql = require("mssql/msnodesqlv8");

const config = {
    connectionString:
        "Driver={ODBC Driver 18 for SQL Server};" +
        "Server=LAPTOP-L0TRSPBA;" +
        "Database=RENTACAR1;" +
        "Trusted_Connection=yes;" +
        "TrustServerCertificate=yes;"
};

// Nese lidhja prishet gjate punes, serveri vazhdon dhe provon perseri
sql.on("error", err => console.error("Database error: " + err.message));

// Nese SQL Server nuk eshte ndezur ende, provon perseri cdo 5 sekonda
async function connect() {
    while (true) {
        try {
            return await sql.connect(config);
        } catch (err) {
            console.error("Can't connect to the database, trying again... (" + err.message + ")");
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }
}

module.exports = connect();
