document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("btnCalcular").addEventListener("click", function() {

        document.getElementById("errorNombre").innerHTML = "";
        document.getElementById("errorCapital").innerHTML = "";
        document.getElementById("errorInst1").innerHTML = "";
        document.getElementById("errorInst2").innerHTML = "";
        document.getElementById("errorInst3").innerHTML = "";
        document.getElementById("errorInst4").innerHTML = "";
        
        var nombre = document.getElementById("nombreCliente").value;
        var capital = parseFloat(document.getElementById("capitalTotal").value);
        
        var nom1 = document.getElementById("nombreInst1").value;
        var porc1 = parseFloat(document.getElementById("porcentaje1").value);
        var rent1 = parseFloat(document.getElementById("rentabilidad1").value);
        
        var nom2 = document.getElementById("nombreInst2").value;
        var porc2 = parseFloat(document.getElementById("porcentaje2").value);
        var rent2 = parseFloat(document.getElementById("rentabilidad2").value);
        
        var nom3 = document.getElementById("nombreInst3").value;
        var porc3 = parseFloat(document.getElementById("porcentaje3").value);
        var rent3 = parseFloat(document.getElementById("rentabilidad3").value);
        
        var nom4 = document.getElementById("nombreInst4").value;
        var porc4 = parseFloat(document.getElementById("porcentaje4").value);
        var rent4 = parseFloat(document.getElementById("rentabilidad4").value);
        
        if(isNaN(porc1)) porc1 = 0;
        if(isNaN(porc2)) porc2 = 0;
        if(isNaN(porc3)) porc3 = 0;
        if(isNaN(porc4)) porc4 = 0;
        if(isNaN(rent1)) rent1 = 0;
        if(isNaN(rent2)) rent2 = 0;
        if(isNaN(rent3)) rent3 = 0;
        if(isNaN(rent4)) rent4 = 0;
        
        var hayError = false;
        
        if(nombre === "") {
            document.getElementById("errorNombre").innerHTML = "El nombre del cliente es obligatorio";
            hayError = true;
        }
        
        if(isNaN(capital) || capital <= 0) {
            document.getElementById("errorCapital").innerHTML = "El capital debe ser mayor que 0";
            hayError = true;
        }

        if(porc1 < 0 || porc1 > 100) {
            document.getElementById("errorInst1").innerHTML = "El porcentaje asignado al instrumento 1 debe estar entre 0 y 100";
            hayError = true;
        }
        if(rent1 < -20 || rent1 > 50) {
            document.getElementById("errorInst1").innerHTML = "La rentabilidad del instrumento 1 debe estar entre -20 y 50";
            hayError = true;
        }

        if(porc2 < 0 || porc2 > 100) {
            document.getElementById("errorInst2").innerHTML = "El porcentaje asignado al instrumento 2 debe estar entre 0 y 100";
            hayError = true;
        }
        if(rent2 < -20 || rent2 > 50) {
            document.getElementById("errorInst2").innerHTML = "La rentabilidad del instrumento 2 debe estar entre -20 y 50";
            hayError = true;
        }

        if(porc3 < 0 || porc3 > 100) {
            document.getElementById("errorInst3").innerHTML = "El porcentaje asignado al instrumento 3 debe estar entre 0 y 100";
            hayError = true;
        }
        if(rent3 < -20 || rent3 > 50) {
            document.getElementById("errorInst3").innerHTML = "La rentabilidad del instrumento 3 debe estar entre -20 y 50";
            hayError = true;
        }

        if(porc4 < 0 || porc4 > 100) {
            document.getElementById("errorInst4").innerHTML = "El porcentaje asignado al instrumento 4 debe estar entre 0 y 100";
            hayError = true;
        }
        if(rent4 < -20 || rent4 > 50) {
            document.getElementById("errorInst4").innerHTML = "La rentabilidad del instrumento 4 debe estar entre -20 y 50";
            hayError = true;
        }
        
        var suma = porc1 + porc2 + porc3 + porc4;
        if(suma !== 100) {
            document.getElementById("errorInst1").innerHTML = "Los porcentajes deben sumar 100% (actual: " + suma + "%)";
            document.getElementById("errorInst2").innerHTML = "Los porcentajes deben sumar 100% (actual: " + suma + "%)";
            document.getElementById("errorInst3").innerHTML = "Los porcentajes deben sumar 100% (actual: " + suma + "%)";
            document.getElementById("errorInst4").innerHTML = "Los porcentajes deben sumar 100% (actual: " + suma + "%)";
            hayError = true;
        }

        if(hayError) {
            document.getElementById("areaResultados").style.display = "none";
            return;
        }

        var rentPonderada = (porc1 * rent1 / 100) + (porc2 * rent2 / 100) + (porc3 * rent3 / 100) + (porc4 * rent4 / 100);

        var valorFinal = capital * (1 + rentPonderada / 100);

        var categoria = "";
        var claseColor = "";
        if(rentPonderada >= 10) {
            categoria = "Portafolio Agresivo";
            claseColor = "agresivo";
        } else if(rentPonderada >= 5) {
            categoria = "Portafolio Equilibrado";
            claseColor = "equilibrado";
        } else if(rentPonderada >= 0) {
            categoria = "Portafolio Conservador";
            claseColor = "conservador";
        } else {
            categoria = "Portafolio en Riesgo";
            claseColor = "riesgo";
        }

        function formatoMoneda(valor) {
            return "$" + Math.round(valor).toLocaleString('es-CL');
        }

        document.getElementById("areaResultados").style.display = "block";

        document.getElementById("resultadoCliente").innerHTML = "<strong>Cliente:</strong> " + nombre + " | <strong>Capital Inicial:</strong> " + formatoMoneda(capital);

        var detalle = "";
        
        var monto1 = (capital * porc1) / 100;
        var final1 = monto1 + (monto1 * rent1 / 100);
        detalle += "<div class='instrumento-resultado'><strong>" + (nom1 || "Instrumento 1") + "</strong><br>";
        detalle += porc1 + "% asignado → " + formatoMoneda(monto1) + "<br>";
        detalle += "Rentabilidad: " + rent1 + "% → <span style='color:" + (rent1 >= 0 ? "#27ae60" : "#e74c3c") + "'>" + (rent1 >= 0 ? "+" : "") + formatoMoneda(monto1 * rent1 / 100) + "</span><br>";
        detalle += "<strong>Valor final: " + formatoMoneda(final1) + "</strong></div>";
        
        var monto2 = (capital * porc2) / 100;
        var final2 = monto2 + (monto2 * rent2 / 100);
        detalle += "<div class='instrumento-resultado'><strong>" + (nom2 || "Instrumento 2") + "</strong><br>";
        detalle += porc2 + "% asignado → " + formatoMoneda(monto2) + "<br>";
        detalle += "Rentabilidad: " + rent2 + "% → <span style='color:" + (rent2 >= 0 ? "#27ae60" : "#e74c3c") + "'>" + (rent2 >= 0 ? "+" : "") + formatoMoneda(monto2 * rent2 / 100) + "</span><br>";
        detalle += "<strong>Valor final: " + formatoMoneda(final2) + "</strong></div>";
        
        var monto3 = (capital * porc3) / 100;
        var final3 = monto3 + (monto3 * rent3 / 100);
        detalle += "<div class='instrumento-resultado'><strong>" + (nom3 || "Instrumento 3") + "</strong><br>";
        detalle += porc3 + "% asignado → " + formatoMoneda(monto3) + "<br>";
        detalle += "Rentabilidad: " + rent3 + "% → <span style='color:" + (rent3 >= 0 ? "#27ae60" : "#e74c3c") + "'>" + (rent3 >= 0 ? "+" : "") + formatoMoneda(monto3 * rent3 / 100) + "</span><br>";
        detalle += "<strong>Valor final: " + formatoMoneda(final3) + "</strong></div>";
        
        var monto4 = (capital * porc4) / 100;
        var final4 = monto4 + (monto4 * rent4 / 100);
        detalle += "<div class='instrumento-resultado'><strong>" + (nom4 || "Instrumento 4") + "</strong><br>";
        detalle += porc4 + "% asignado → " + formatoMoneda(monto4) + "<br>";
        detalle += "Rentabilidad: " + rent4 + "% → <span style='color:" + (rent4 >= 0 ? "#27ae60" : "#e74c3c") + "'>" + (rent4 >= 0 ? "+" : "") + formatoMoneda(monto4 * rent4 / 100) + "</span><br>";
        detalle += "<strong>Valor final: " + formatoMoneda(final4) + "</strong></div>";
        
        document.getElementById("detalleInstrumentos").innerHTML = detalle;

        document.getElementById("rentabilidadPonderada").innerHTML = "<strong>Rentabilidad Ponderada:</strong> " + rentPonderada.toFixed(2) + "%";
        document.getElementById("valorFinal").innerHTML = "<strong>Valor Final del Portafolio:</strong> " + formatoMoneda(valorFinal);

        var catDiv = document.getElementById("categoriaPortafolio");
        catDiv.innerHTML = "<strong>" + categoria + "</strong>";
        catDiv.className = "categoria-portafolio " + claseColor;
        
    });
});
