let table = document.getElementById("table");


colecaoElementos.forEach(e =>{
   //coletar a posição do elemento pela coluna e fileira, depois colocar elementos span, h3, h2, p dentro de um button
    let tdposicao = document.getElementById("row"+e.coluna).item(e.linha);
    document.createElement("span");
    document.createElement("h3");
    document.createElement("h2");
    document.createElement("p");
});
