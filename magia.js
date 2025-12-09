// 1. String -> Int -> String -> [String] -> [String] -> [a] -> Object
function crearAprendiz(nombre, energia, casa, habilidades, inscripciones, hechizos){
  return {
    nombre: nombre,
    energia:energia,
    casa: casa,
    habilidades: habilidades,
    inscripciones: inscripciones,
    hechizos: hechizos
  }
  //return new Aprendiz(nombre, energia, casa, habilidades, inscripciones, hechizos)
  
  
  
}

// 2. Object -> Int
function energiaBase(aprendiz){
  return aprendiz.energia
}

// 3. Object -> String -> Boolean
function esDeCasa(aprendiz, casa){
  return aprendiz.casa == casa
}

// 4. Object -> String -> Boolean
function tieneHabilidad(aprendiz, habilidad){
  return aprendiz.habilidades.includes(habilidad)
}

// 5. [Object] -> [String]
function listarNombres(aprendices){
  return aprendices.map(aprendiz => aprendiz.nombre)
}

// 6. [Object] -> String -> [Object]
function filtrarPorCasa(aprendices, casa){
  return aprendices.filter(aprendiz => aprendiz.casa == casa)
}

// 7. [Object] -> Int
function sumarEnergias(aprendices){
  return aprendices.reduce((acc, aprendiz) => acc += energiaBase(aprendiz), 0)
}

// 8. Object -> String -> Object
function agregarInscripcion(aprendiz, inscripcion){
  return crearAprendiz(
    aprendiz.nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades,
    aprendiz.inscripciones.concat(inscripcion),
    aprendiz.hechizos
  )
}

// 9. Object -> String -> Object
function renombrarAprendiz(aprendiz, nombre){
  return crearAprendiz(
    nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades,
    aprendiz.inscripciones,
    aprendiz.hechizos
  )
}

// 10. Object -> Int -> Boolean
function esPoderoso(aprendiz, umbral){
  return energiaBase(aprendiz) > umbral
}

// 11. Int -> a
function potenciarEnergia(factor){
    return (aprendiz) => crearAprendiz(
        aprendiz.nombre,
        aprendiz.energia * factor,
        aprendiz.casa,
        aprendiz.habilidades,
        aprendiz.inscripciones,
        aprendiz.hechizos
    );
    
}

// 12. [Object] -> String -> [Object]
function filtrarHabilidad(aprendices, habilidad){
  return aprendices.filter(aprendiz => aprendiz.habilidades.includes(habilidad))
}

// 13. [Object] -> Object
function contarPorCasa(aprendices) {
  let casas = {};

  aprendices.forEach(aprendiz => {
    let casaDelAprendiz = aprendiz.casa;

    if (casas[casaDelAprendiz]) {
      casas[casaDelAprendiz] += 1;
    } else {
      casas[casaDelAprendiz] = 1;
    }
  });

  return casas;
}

// 14. [Object] -> String -> [Object]
function ordenarPorEnergia(aprendices, orden = "asc"){
    const copia = structuredClone(aprendices);
    if(orden == "asc"){
        return copia.sort((a, b) => a.energia - b.energia)
    }
    if(orden == "desc"){
        return copia.sort((a, b) => b.energia - a.energia)
    }
}


// 15. Object -> Object -> Object
function fusionarAprendices(aprendizA, aprendizB) {
    return crearAprendiz(
        aprendizA.nombre + "&" + aprendizB.nombre,
        sumarEnergias([aprendizA, aprendizB]),
        aprendizA.casa != null ? aprendizA.casa : aprendizB.casa,
        [...new Set([...aprendizA.habilidades, ...aprendizB.habilidades])],
        [...new Set([...aprendizA.inscripciones, ...aprendizB.inscripciones])],
        [...new Set([...aprendizA.hechizos, ...aprendizB.hechizos])] 
    )
}

// 16. [a] -> b
// compone funciones de izquierda a derecha en el array
function componerTransformaciones(transformaciones){
  return x => transformaciones.reduce((acc, transformacion) => transformacion(acc), x);
}

// 17. String -> a
function eliminarInscripcion(inscripcionAEliminar){
    return aprendiz => crearAprendiz(
        aprendiz.nombre,
        aprendiz.energia,
        aprendiz.casa,
        aprendiz.habilidades,
        aprendiz.inscripciones.filter(inscripcion => inscripcion !== inscripcionAEliminar),
        aprendiz.hechizos
    )
}

// 18. a -> b
function transformarHabilidades(transformacion){
  return aprendiz => crearAprendiz(
    aprendiz.nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades.map(transformacion),
    // transformacion(aprendiz.habilidades),
    aprendiz.inscripciones,
    aprendiz.hechizos
    
  )
}

// 19. String -> a
function aprenderHabilidad(habilidad){
  return aprendiz => crearAprendiz(
    aprendiz.nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades.includes(habilidad) ? aprendiz.habilidades : aprendiz.habilidades.concat(habilidad),
    aprendiz.inscripciones,
    aprendiz.hechizos
  )
}

// 20 int -> a
function nivelarEnergias(umbral){
  //sin terminar
  return aprendices => {
    let sobrante = 0;
    let aprendicesANivelar = [];
    aprendices.foreach(aprendiz => {
      if(aprendiz.energia > umbral){
        sobrante += aprendiz.energia - umbral
        aprendiz.energia = umbral;
      }
      if(aprendiz.energia < umbral){
        aprendicesANivelar.push(aprendiz);
      }
    });
    if (aprendicesANivelar.length === 0) {
      // devolver en igualdad a todos
    }
    let energiaPorAprendiz = sobrante / aprendicesANivelar;
    let ultimoSobrante = 0;
    aprendicesANivelar.foreach(aprendiz => {
      if (aprendiz.energia + energiaPorAprendiz >= umbral) {
        ultimoSobrante += aprendiz.energia - umbral;
        aprendiz.energia = umbral;
      } else {
        aprendiz.energia += energiaPorAprendiz;
      }
    });
  }
  /*
    opcion 2: tomar la energia sobrante y repartirla de 1 en 1 a los que no lleguen al umbral, si uno iguala el umbral lo quita del bucle.
  */
}


// 21. a -> Object
function aprenderHechizo(hechizo){
  return aprendiz => crearAprendiz(
    aprendiz.nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades,
    aprendiz.inscripciones,
    // ver si esto significa por "nombre" o hay que hacerlo con el prototype y ver el name de la funcion
    aprendiz.hechizos.includes(hechizo) ? aprendiz.hechizos : aprendiz.hechizos.concat(hechizo),
  )
}

// 22.  Object -> Object -> Object -> Object
/*
lanzarHechizoSobre
Recibe nombre del hechizo, lanzador (aprendiz que lanza) y objetivo (aprendiz
objetivo). Devuelve nuevo objetivo transformado por el efecto del hechizo
correspondiente si el lanzador lo posee. Debe validar existencia del hechizo en el
lanzador y no mutar ninguno de los dos aprendices. Permitir que ciertos
hechizos afecten también al lanzador (p. ej. retroceso) y documentar
esos casos.
*/

function lanzarHechizoSobre(hechizo, lanzador, objetivo){
  if(!lanzador.hechizos.includes(hechizo)){
    throw new Error("El lanzador no posee el hechizo")
  }
  const copiaLanzador = {...lanzador};
  const copiaObjetivo = {...objetivo};
  const res = hechizo(copiaLanzador, copiaObjetivo);

  return res;
}



// 23. Int -> Object -> Object -> Object
const ENERGIA_MAXIMA = 999;
function transferirEnergiaEntre(cantidad, donante, receptor){
  if (donante.energia - cantidad < 0) {
    throw new Error("El donante no puede quedar en energia negativa");
  }
  if(receptor.energia + cantidad > ENERGIA_MAXIMA){
    throw new Error("El receptor no puede tener mas de la energia maxima")
  }
  return {
    donante: crearAprendiz(
      donante.nombre,
      donante.energia - cantidad,
      donante.casa,
      donante.habilidades,
      donante.inscripciones,
      donante.hechizos
    ),
    receptor: crearAprendiz(
      receptor.nombre,
      receptor.energia + cantidad,
      receptor.casa,
      receptor.habilidades,
      receptor.inscripciones,
      receptor.hechizos
    )
  }
}

/*
compartirHechizo
El aprendiz origen comparte una copia del hechizo (mismo objeto o clon según la
regla que definas) con el destino. No debe eliminar el hechizo del origen.
Devolver ambas copias actualizadas.
*/
// 24. a -> Object -> Object -> Object
function compartirHechizo(hechizo, origen, destino){
  if(!origen.hechizos.includes(hechizo)){
    throw new Error("El aprendiz origen no posee el hechizo")
  }
  const copiaOrigen = crearAprendiz(
    origen.nombre,
    origen.energia,
    origen.casa,  
    origen.habilidades,
    origen.inscripciones,
    origen.hechizos
  );  
  const copiaDestino = crearAprendiz(
    destino.nombre,
    destino.energia,
    destino.casa,  
    destino.habilidades,
    destino.inscripciones,
    destino.hechizos.includes(hechizo) ? destino.hechizos : destino.hechizos.concat(hechizo)
  );
  return {
    origen: copiaOrigen,
    destino: copiaDestino
  }  
}
// 25. String -> a
function anularHechizoDe(nombreHechizo){
  return aprendiz => crearAprendiz(
    aprendiz.nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades,
    aprendiz.inscripciones,
    aprendiz.hechizos.filter(hechizo => hechizo.name !== nombreHechizo)
  )
}

// 26.
function combinarHechizos(hechizos){
  
}

// 27. 
function dueloDeclarativo() {
  // Tab to edit
}

// 28. 
function cascadaDeHechizos(hechizos){
  return (lanzador, objetivo) => hechizos.reduce(
    ([l, o], hechizo) => hechizo(l, o),
    [lanzador, objetivo]
  );
}

// 29.
function balancearHechizos(){
  
}

// 30. Object -> Object
// Crea un hechizo supremo que es la composición de todos los hechizos del aprendiz
// El aprendiz resultante tendrá solo este hechizo supremo


function hechizoSupremo(aprendiz){
 
  const supremo = (lanzador, objetivo) => {
    return aprendiz.hechizos.reduce(
      ([l, o], hechizo) => hechizo(l, o),
      [lanzador, objetivo]
    );
  };

    return crearAprendiz(
    aprendiz.nombre,
    aprendiz.energia,
    aprendiz.casa,
    aprendiz.habilidades,
    aprendiz.inscripciones,
    [supremo]
  );
}




function bolaDeFuego(l, o) {
  const nuevoL = {
    ...l,
    energia: l.energia - 50,
    efectoNeg: "lentitud por 3 segundos"
  };

  const nuevoO = {
    ...o,
    estado: "quemado"
  };

  return [nuevoL, nuevoO];
}

function curar(l, o) {//l=lanzador, o=objetivo
  return [
    { ...l },
    { ...o, estado: "sano" }
  ];
}
function curacion(){
  console.log('Te curas 20 puntos de vida');
}
/*    Aprendices de prueba   */
let ap1 = crearAprendiz('horacio', 200, 'casa1', ['robo de vida 1', 'fuerza 1'], ['inscripcion1'], [bolaDeFuego, curar]);
let ap2 = crearAprendiz('ap2', 250, 'casa1', ['rodada 1'], ['inscripcion2'], [curacion]);
let ap3 = crearAprendiz('ap3', 300, 'casa2', ['fuerza 1', 'rodada 1'], ['inscripcion1'], [bolaDeFuego])
let aprendices = [
  ap1,
  ap2,
  ap3,
];
let transformaciones = [
  x => x*2,
  x => x*2,
  x => x*4
];
let aMayusculas = str => str.toUpperCase();





//console.log(energiaBase(ap1));
//console.log(esDeCasa(ap1, 'casa1'));
//console.log(tieneHabilidad(ap1, 'robo de vida 1'));
//console.log(listarNombres(aprendices));
//console.log(filtrarPorCasa(aprendices, 'casa1'));
//console.log(sumarEnergias(aprendices));
//console.log(agregarInscripcion(ap1, 'inscripcion agregada'));
//console.log(renombrarAprendiz(ap1, 'nombre cambiado'));
//console.log(esPoderoso(ap1, 100));
//let energiaPor3 = potenciarEnergia(3);
//console.log(energiaPor3(ap1));
//console.log(filtrarHabilidad(aprendices, 'fuerza 1'));
//console.log(contarPorCasa(aprendices));
//console.log(ordenarPorEnergia(aprendices));
//console.log(ordenarPorEnergia(aprendices, 'desc'));
//console.log(fusionarAprendices(aprendices[1], aprendices[2]));
//console.log(componerTransformaciones(transformaciones)(2))
//let eliminarInscripcionInscripcion1 = eliminarInscripcion('inscripcion1');
//console.log(eliminarInscripcionInscripcion1(ap1));
//let habilidadesAMayusculas = transformarHabilidades(aMayusculas);
//console.log(habilidadesAMayusculas(ap1));
//const aprenderToqueDeMidas = aprenderHabilidad('toque de midas 1');
//console.log(aprenderToqueDeMidas(ap1))
//let aprenderCuracion = aprenderHechizo(curacion);
//console.log(aprenderCuracion(ap1));
//console.log(lanzarHechizoSobre(bolaDeFuego, ap1, ap2));
//console.log(compartirHechizo(bolaDeFuego, ap1, ap2));

//let anularBolaDeFuego = anularHechizoDe('bolaDeFuego');
//console.log(anularBolaDeFuego(ap1));

//const combo = cascadaDeHechizos([curar, bolaDeFuego]);
//ap1 = aprenderHechizo(combo)(ap1);
//console.log(lanzarHechizoSobre(combo, ap1, ap2));


let apSupremo = hechizoSupremo(ap1);
console.log(lanzarHechizoSobre(apSupremo.hechizos[0], apSupremo, ap2));



// UNIDAD 2
/*
class Golem{
  contructor(id, material, energia, estado){
    this.id = id;
    this.material = material;
    this.energia = energia;
    this.estado = estado;
  }
  lanzar(){
    console.log('!(@&@*');
  }
}
class Hechizo{
  lanzar(){
    
  }
}
class Invocacion{
  constructor(...args){
    args.forEach((arg, i) => {
      this[`arg${i + 1}`] = arg;
    });
  }
}





let golem1 = new Golem(1, 'roca', 350, 'nuevo');
//console.log(inspeccionarPropiedad(golem1, 'energia'))
golem1.lanzar()

*/