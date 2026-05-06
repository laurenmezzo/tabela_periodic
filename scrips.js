colecaoElementos.forEach(e => {
    let tRow = document.getElementById("row"+e.linha);
    //console.log(tRow);
    let tPosition = tRow.getElementsByTagName("td").item(e.coluna);
    console.log(tPosition);
    tPosition.innerHTML = "<span>"+e.massaAtomica+"</span><h3>"+e.numeroAtomico+"</h3><h2>"+e.simbolo+"</h2><p>"+e.nome+"</p>";

});


//  Do Sandreko perereko
/*
let tabela = '';
for (let linha = 1; linha <= 10; linha++) {
    tabela = tabela + '<tr>';
    // coluna
    for (let coluna = 1; coluna <= 18; coluna++) {
        // procurar no array o elemento por linha e coluna
        
        const resultado = colecaoElementos.filter(elem => {
            return elem.coluna === coluna && elem.linha === linha;
        });
        console.log(resultado[coluna].simbolo);
        tabela = tabela + "<td><span>"+resultado[coluna].massaAtomica+"</span><h3>"+resultado?.numeroAtomico+"</h3><h2>"+resultado?.simbolo+"</h2><p>"+resultado?.nome+"</p></td>";  
        
    }    
    tabela = tabela + '</tr>';
}
document.getElementById('tperiodica').innerHTML = tabela;
*/