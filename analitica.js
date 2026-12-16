function valorVenta(venta){
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas){
    let total=0;

for(let venta of ventas){
    if(venta.cantidad>0){
        let valor=valorVenta(venta);
        total = total+valor;
    }
}
return total;
}

function unidadesVendidas(ventas){
    let totalUnidades=0;

    for(let venta of ventas){
        if (venta.cantidad>0){
            totalUnidades=totalUnidades+venta.cantidad;
        }
    }
    return totalUnidades;
}

function ventaMayor(ventas){
    let ventaMasGrande=null;
    let valorMasGrande=0;

    for(let venta of ventas){
        if(venta.cantidad>0){
            let valorDeEstaVenta=valorVenta(venta);
            if (ventaMasGrande==null){
                ventaMasGrande=venta;
                valorMasGrande=valorDeEstaVenta;
            }else{
                if (valorDeEstaVenta>valorMasGrande){
                    ventaMasGrande=venta;
                    valorMasGrande=valorDeEstaVenta;
                }
            }
        }
    }
    return ventaMasGrande;
}

function ticketPromedio(ventas){
    let totalVentas=0;
    let cantidadVentas=0;

    for(let venta of ventas){
        if(venta.cantidad>0){
            let valorDeEstaVenta=valorVenta(venta);
            totalVentas=totalVentas+valorDeEstaVenta;
            cantidadVentas=cantidadVentas+1;
        }
    }
    if(cantidadVentas==0){
        return 0;
    }
    return totalVentas/cantidadVentas
}

function normalizarTexto(texto){
    return texto.trim().toLowerCase();
}

function ventasPorCiudad(ventas, ciudad){
    let ciudadBuscada=normalizarTexto(ciudad);
    let  totalCiudad=0;

    for(let venta of ventas){
        let ciudadDeVenta=normalizarTexto(venta.ciudad);
        if(venta.cantidad>0){
            if(ciudadDeVenta==ciudadBuscada){
                let valorDeEstaVenta=valorVenta(venta);
                totalCiudad=totalCiudad+valorDeEstaVenta;
            }
        }
    }
    return totalCiudad;
}

function totalVendidoM(ventas) {
    let validas=ventas.filter(function (venta){
        return venta.cantidad>0;
    });

    let valores=validas.map(function(venta){
        return valorVenta(venta);
    });

    return valores.reduce(function(suma,valor){
        return suma+valor;
    },0);
}

function unidadesVendidasM(ventas){
    let validas=ventas.filter(function(venta){
        return venta.cantidad>0; 
 });

 let cantidades=validas.map(function(venta){
    return venta.cantidad;
 });

 return cantidades.reduce(function(suma,cantidad){
    return suma+cantidad;
 },0);
}

function ventasPorCiudadM(ventas,ciudad){
    let buscada=normalizarTexto(ciudad);

    let validas=ventas.filter(function(venta){
        let ciudadVenta=normalizarTexto(venta.ciudad);
        return venta.cantidad>0 && ciudadVenta==buscada;
    });

    let valores=validas.map(function(venta){
        return valorVenta(venta);
    });

    return valores.reduce(function(suma, valor){
        return suma+valor;
    },0);
}

function totalCiudadUnaPasada(ventas,ciudad){
    let buscada =normalizarTexto(ciudad);
    let suma=0;

    for(let i=0; i<ventas.length; i++){
        let venta=ventas[i];
        let ciudadVenta=normalizarTexto(venta.ciudad);
        if (venta.cantidad>0 && ciudadVenta==buscada){
            suma=suma+valorVenta(venta);
        }
    }
    return suma;
}
function totalCiudadCadena(ventas,ciudad){
    let buscada =normalizarTexto(ciudad);
    return ventas
    .map(function(venta){
        return{
            venta:venta,
            ciudad:normalizarTexto(venta.ciudad)
        };
    })
    .filter(function(dato){
        return dato.venta.cantidad>0 && dato.ciudad==buscada;
    })
    .map(function(dato){
        return valorVenta(dato.venta);
    })
    .reduce(function(suma,valor){
        return suma+valor;
    },0);
}

function convertirNombreCiudad(ciudad){
    let texto=normalizarTexto(ciudad);
    return texto.charAt(0).toupperCase()+texto.slice(1);
}
function totalPorCiudad(ventas){
    let resultado={};

    for(let i=0;i<ventas.length; i++){
        let venta=ventas[i];
        if(venta.cantidad>0){
            let ciudad=convertirNombreCiudad(venta.ciudad);
            if(resultado[ciudad]==null){
                resultado[ciudad]=0;
            }
            resultado[ciudad]=resultado[ciudad]+valorVenta(venta);
        }
    }
    return resultado;
}

