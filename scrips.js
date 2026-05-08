//https://www.w3schools.com/howto/howto_css_modals.asp
colecaoElementos.forEach(e => {
    let tRow = document.getElementById("row"+e.linha);
    //console.log(tRow);
    let tPosition = tRow.getElementsByTagName("td").item(e.coluna);
    console.log(tPosition);
    tPosition.innerHTML = "<button onclick='modalPopup()'><span>"+e.massaAtomica+"</span><h3>"+e.numeroAtomico+"</h3><h2>"+e.simbolo+"</h2><p>"+e.nome+"</p></button>";
    if (e.grupo === 'metal alcalino'){
        tPosition.style.backgroundColor = "#73ffc0";
        tPosition.style.border = "1px solid #020211";
    } else if (e.grupo === 'metal alcalino-terroso'){
        tPosition.style.backgroundColor = "#56FF70FF";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'lantanídeo'){
        tPosition.style.backgroundColor = "#FFF95B";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'actinoid'){
        tPosition.style.backgroundColor = "#7EF06F";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'metal de transição') {
        tPosition.style.backgroundColor = "#fabe3dff";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'metal') {
        tPosition.style.backgroundColor = "#8DC2D9FF";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'metalóide'){
        tPosition.style.backgroundColor = "#C48CF2FF";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'não metal') {
        tPosition.style.backgroundColor = "#D99A8CFF";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'halogênio') {
        tPosition.style.backgroundColor = "#1FCDE8FF";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'gás nobre') {
        tPosition.style.backgroundColor = "#C247CDFF";
        tPosition.style.border = "1px solid #020211";
    }else if (e.grupo === 'post-transition metal'){
        tPosition.style.backgroundColor = "#D59826FF";
        tPosition.style.border = "1px solid #020211";
    }else {
        console.log(tPosition);
    };

});

function modalPopup(){

};