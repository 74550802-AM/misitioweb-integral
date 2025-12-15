
function mostrarModal() {
    document.getElementById("modalExito").style.display = "flex";
}


function cerrarModal() {
    document.getElementById("modalExito").style.display = "none";
}


document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    

    
    mostrarModal();
});
