const products = ['Lampu','Kipas','Radio','Speaker','Laptop'];
// products.push('Charger'); // menambahkan value didalam array

// for(let i=0;i<products.length;i++){
//     console.log(products[i]);

//     const productsList = document.getElementById ('productsList');
//     productsList.innerHTML += `<p>${products[i]}</p>` //backtype untuk menampilkan data di javascript
// }
// --------------------------------------------
// const array = products.map(myFunc);
//     function myFunc(item){
//         console.log(item);
//     }
// --------------------------------------------
// products.map(item =>{console.log(item)
//     productsList.innerHTML += `<p>${item}</p>`});
// --------------------------------------------
const input = document.getElementById('itemInput');

const form = document.getElementById("addItemForm")
form.addEventListener("submit",addData);
function addData(){
   const newItem = input.value;
   localStorage.setItem("Data",newItem);
   products.push(newItem);
   localStorage.setItem("Product", products);
}


const productsList = document.getElementById('productList');
productList.innerHTML += `<p>${localStorage.getItem("Product")}</p>`;
