 
async function apicall() {
    try {
        const response = await fetch("https://dummyjson.com/products");

        const data = await response.json();

        const table = document.getElementById("tableData");

        data.products.forEach(product => {

            table.innerHTML += `
                <tr>
                    <td>${product.id}</td>
                    <td>${product.title}</td>
                    <td>${product.price}</td>
                    <td>${product.category}</td>
                </tr>
            `;

        });

    }
    catch(error) {
        console.log(error);
    }
}

apicall();
