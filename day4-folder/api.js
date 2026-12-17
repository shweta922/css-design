 
async function apicall() {
   try {
        const response = await fetch("https://dummyjson.com/products");

        const data = await response.json();

        const table = document.getElementById("tableData");

        data.products.forEach(product => {

            table.innerHTML += `
                <tr class="product-row">

                    <td>${product.id}</td>
                    <td>${product.title}</td>
                    <td>${product.price}</td>
                    <td>${product.category}</td>
                    <td><span class="available">Available</span></td>
                </tr>
            `;

        });

    }
    catch(error) {
        console.log(error);
        const table = document.getElementById("tableData");
         table.innerHTML ="Api is not responding"
    }
}

apicall();
