                                  // Logica de presupuesto
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPresupuesto');
    const totalSpan = document.getElementById('total');
    const infoHoras = document.getElementById('info-horas');

                                // Validacion dinamica de datos
    const validar = (id, regex, max, msg) => {
        const input = document.getElementById(id);
        const error = document.getElementById(`err-${id}`);
        
        input.addEventListener('input', () => {
            const isValid = regex.test(input.value) && input.value.length <= max;
            if (!isValid && input.value !== "") {
                error.textContent = msg;
                input.style.border = "1px solid red";
            } else {
                error.textContent = "";
                input.style.border = "1px solid rgba(0,0,0,0.1)";
            }
        });
    };
    validar('nombre', /^[a-zA-ZÁéíóúñÑ\s]*$/, 15, "Máximo 15 letras");
    validar('apellido', /^[a-zA-ZÁéíóúñÑ\s]*$/, 40, "Máximo 40 letras");
    validar('telefono', /^[0-9]*$/, 9, "Máximo 9 números");
    validar('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 50, "Email no válido");

                             //cambio dinamico de presupesto
    const calcular = () => {
        const servicio = document.getElementById('producto');
        const precioBase = parseFloat(servicio.value) || 0;
        const horas = parseFloat(servicio.options[servicio.selectedIndex].dataset.horas || 0);
        const diasAntelacion = parseInt(document.getElementById('plazo').value) || 1;

                                // Actualizar info de horas
        if(horas > 0) {
            infoHoras.textContent = `Duración estimada del servicio: ${horas}h`;
        } else {
            infoHoras.textContent = "";
        }

                           /* Lógica de Descuento: Tope 10%
                              mas horas de servicio, mayor descuento base ( 1% por cada hora de trabajo).
                              (1% por cada semana de antelación).*/ 
                                    
        let porcentajeDesc = 0;
        if (precioBase > 0) {
            let descPorHoras = (horas * 0.01); 
            let descPorAntelacion = (diasAntelacion * 0.01); 
            porcentajeDesc = Math.min(descPorHoras + descPorAntelacion, 0.10); 
        }

                                                   // Extras
        let totalExtras = 0;
        document.querySelectorAll('.extra:checked').forEach(extra => {
            totalExtras += parseFloat(extra.value);
        });

                                                // Operacion final
        const subtotal = precioBase + totalExtras;
        const ahorro = subtotal * porcentajeDesc;
        const totalFinal = subtotal - ahorro;

        totalSpan.textContent = totalFinal > 0 ? totalFinal.toFixed(2) : "0";
    };

    form.addEventListener('input', calcular);
    
    document.getElementById('btnReset').addEventListener('click', () => {
        setTimeout(calcular, 10);
    });

                                                    // Envío final
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const errores = document.querySelectorAll('.error');
        let hayErrores = Array.from(errores).some(err => err.textContent !== "");

        if (!hayErrores && document.getElementById('privacidad').checked) {
            alert("¡Cita solicitada! En breve confirmaremos el horario para tu mascota.");
            form.reset();
            calcular();
        } else {
            alert("Por favor, rellena los datos correctamente y acepta las condiciones.");
        }
    });
});