/*
let table = document.getElementById("table");
function fillTable(){
    let tdRow = document.getElementById("row"+colecaoElementos.coluna);
    console.log(tdRow);
    document.createElement("span");
    document.createElement("h3");
    document.createElement("h2");
    document.createElement("p");
}
colecaoElementos.forEach(fillTable);
*/
let tabela = '';
//  Do Sandreko perereko
for (let linha = 1; linha <= 10; linha++) {
    tabela = tabela + '<tr>';
    // coluna
    /*
    for (let coluna = 1; coluna <= 18; coluna++) {

        // procurar no array o elemento por linha e coluna
        
        const resultado = colecaoElementos.filter(elem => {
            return elem.coluna === coluna && elem.linha === linha;
        });
        console.log(resultado[coluna].simbolo);
        tabela = tabela + "<td><span>"+resultado[coluna].massaAtomica+"</span><h3>"+resultado?.numeroAtomico+"</h3><h2>"+resultado?.simbolo+"</h2><p>"+resultado?.nome+"</p></td>";  
        */
       
       console.log(colecaoElementos[legal].simbolo); 
       tabela = tabela + "<td><span>"+colecaoElementos[legal].simbolo+"</span><h3>"+colecaoElementos[legal].simbolo+"</h3><h2>"+colecaoElementos[legal].simbolo+"</h2><p>"+colecaoElementos[legal].simbolo+"</p></td>";  
    }    
    tabela = tabela + '</tr>';
}
document.getElementById('tperiodica').innerHTML = tabela;