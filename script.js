function hexToAscii(hex) {
    
    hex = hex.replace(/^0x/, '').replace(/\s+/g, '');

    let str = '';
    for (let i = 0; i < hex.length; i += 2) {
        const byte = hex.substr(i, 2);
        str += String.fromCharCode(parseInt(byte, 16));
    }
    return str;
}

function revelar() {
    const codigo = document.getElementById("input").value;
    const revelado = hexToAscii(codigo);
    document.getElementById("resultado").textContent  = revelado;
}
