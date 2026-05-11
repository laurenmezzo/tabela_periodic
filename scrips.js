//https://www.w3schools.com/howto/howto_css_modals.asp
colecaoElementos.forEach(e => {
    let tRow = document.getElementById("row"+e.linha);
    //console.log(tRow);
    let tPosition = tRow.getElementsByTagName("td").item(e.coluna);
    console.log(tPosition);
    tPosition.innerHTML = "<button onclick='modalPopup("+e.numeroAtomico+")'><span>"+e.massaAtomica+"</span><h3>"+e.numeroAtomico+"</h3><h2>"+e.simbolo+"</h2><p>"+e.nome+"</p></button>";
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
let modal = document.getElementById("modalTotal");

function modalPopup(input){
    modal.style.display = "block";
    let rInput = input - 1;
    let modElm = document.getElementById("modalElement");
    modElm.innerHTML = "<span>"+colecaoElementos[rInput].massaAtomica+"</span><h3>"+colecaoElementos[rInput].numeroAtomico+"</h3><h2>"+colecaoElementos[rInput].simbolo+"</h2><h4>"+colecaoElementos[rInput].nome+"</h4>";
    if (colecaoElementos[rInput].grupo === 'metal alcalino'){
        modElm.style.backgroundColor = "#73ffc0";
        modElm.style.border = "1px solid #020211";
    } else if (colecaoElementos[rInput].grupo === 'metal alcalino-terroso'){
        modElm.style.backgroundColor = "#56FF70FF";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'lantanídeo'){
        modElm.style.backgroundColor = "#FFF95B";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'actinoid'){
        modElm.style.backgroundColor = "#7EF06F";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'metal de transição') {
        modElm.style.backgroundColor = "#fabe3dff";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'metal') {
        modElm.style.backgroundColor = "#8DC2D9FF";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'metalóide'){
        modElm.style.backgroundColor = "#C48CF2FF";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'não metal') {
        modElm.style.backgroundColor = "#D99A8CFF";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'halogênio') {
        modElm.style.backgroundColor = "#1FCDE8FF";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'gás nobre') {
        modElm.style.backgroundColor = "#C247CDFF";
        modElm.style.border = "1px solid #020211";
    }else if (colecaoElementos[rInput].grupo === 'post-transition metal'){
        modElm.style.backgroundColor = "#D59826FF";
        modElm.style.border = "1px solid #020211";
    }else {
        console.log(modElm);
    };
    document.getElementById("aditInfo").innerHTML= "<p>Group:"+colecaoElementos[rInput].grupo+"</p><br><p>State at room temperature:"+colecaoElementos[rInput].estadoPadrao+"</p><br><p>Boiling point:"+colecaoElementos[rInput].pontoDeEbulicao+"</p><br><p>Melting point:"+colecaoElementos[rInput].pontoDeFusao+"</p><br><p>Density:"+colecaoElementos[rInput].densidade+"</p><br><p>Electronic configuration:"+colecaoElementos[rInput].configuracaoEletronica+"</p><br><p>Ionization energy:"+colecaoElementos[rInput].energiaDeIonizacao+"</p><br><p>Oxidation states:"+colecaoElementos[rInput].estadosDeOxidacao+"</p><br><p>Electron affinity:"+colecaoElementos[rInput].afinidadeEletronica+"</p><br><p>Atomic radius:"+colecaoElementos[rInput].raioAtomico+"</p><br><p>Van Der Waals radius:"+colecaoElementos[rInput].raioDeVanDerWaals+"</p><br><p>Ionization radius:"+colecaoElementos[rInput].raioIonico+"</p><br><p>Year of discovery:"+colecaoElementos[rInput].anoDeDescoberta+"</p>"
};

function modalClose(){
    modal.style.display = "none";
};
