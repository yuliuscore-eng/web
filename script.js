document.addEventListener('DOMContentLoaded', function() {
    const diaSelect = document.getElementById('dia');
    const mesSelect = document.getElementById('mes');
    const añoSelect = document.getElementById('año');
    const formRegistro = document.getElementById('form-registro');

    // Llenar los días (1-31)
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        diaSelect.appendChild(option);
    }

    // Llenar los meses (1-12)
    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    meses.forEach((mes, index) => {
        const option = document.createElement('option');
        option.value = index + 1;
        option.textContent = mes;
        mesSelect.appendChild(option);
    });

    // Llenar los años (desde el actual hasta hace 100 años)
    const añoActual = new Date().getFullYear();
    for (let i = añoActual; i >= añoActual - 100; i--) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        añoSelect.appendChild(option);
    }

    // Manejar el envío del formulario
    formRegistro.addEventListener('submit', function(event) {
        // Evita que el formulario se envíe y recargue la página.
        event.preventDefault(); 
        
        // Muestra el mensaje en una ventana emergente.
        alert('No eres digno.');
        
        // Restablece todos los campos del formulario a sus valores iniciales.
        formRegistro.reset();
    });
});