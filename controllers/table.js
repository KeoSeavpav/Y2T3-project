function createTable(data, tableName = "Table") {

    if (!data || data.length === 0) {
        return `
            <h1>${tableName}</h1>
            <p>No data found</p>
        `;
    }

    const columns = Object.keys(data[0]);

    let html = `
    <html>

    <head>

        <title>${tableName}</title>

        <style>

            body{
                font-family: Arial;
                padding:20px;
            }

            table{
                border-collapse: collapse;
                width:100%;
            }

            th, td{
                border:1px solid black;
                padding:10px;
                text-align:left;
            }

            th{
                background:lightgray;
            }

        </style>

    </head>

    <body>

        <h1>${tableName}</h1>

        <table>

            <tr>
    `;

    // headers
    columns.forEach(column => {
        html += `<th>${column}</th>`;
    });

    html += `</tr>`;

    // rows
    data.forEach(row => {

        html += `<tr>`;

        columns.forEach(column => {
            html += `<td>${row[column]}</td>`;
        });

        html += `</tr>`;
    });

    html += `
        </table>

    </body>

    </html>
    `;

    return html;
}

export default createTable;