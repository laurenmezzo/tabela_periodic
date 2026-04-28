JSON.parse(colecaoElementos);
colecaoElementos.forEach(fillTable);
function fillTable(item){
    let bugiganga = document.getElementById('row'+colecaoElementos.linha);
    console.log(bugiganga);
};