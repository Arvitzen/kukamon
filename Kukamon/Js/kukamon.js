const sectionSeleccionarAtaque = document.getElementById('seleccionar-ataque')
const sectionReiniciar = document.getElementById('reiniciar')
const botonKukaJugador = document.getElementById('boton-kukas')
const botonReiniciar = document.getElementById('boton-reiniciar')

const sectionSeleccionarKuka = document.getElementById('seleccionar-kuka')
const spanKukaJugador = document.getElementById('kuka-jugador')

const spanKukaEnemigo = document.getElementById('kuka-enemigo')

const spanVidasJugador = document.getElementById('vidas-jugador')
const spanVidasEnemigo = document.getElementById('vidas-enemigo')

const sectionMensajes = document.getElementById('resultado')
const ataquesDelJugador = document.getElementById('ataques-del-jugador')
const ataquesDelEnemigo = document.getElementById('ataques-del-enemigo')
const contenedorTarjetas = document.getElementById('contenedorTarjetas')
const contenedorAtaques = document.getElementById('contenedorAtaques')

const sectionVerMapa = document.getElementById('ver-mapa')
const mapa = document.getElementById('mapa')

let kukamones = []
let ataqueJugador =[]
let ataqueEnemigo = []
let opcionDeKukamones
let inputVagiquirt
let inputMiacalifak
let inputRapicum
let kukaJugador
let kukaJugadorObjeto
let ataquesKukamon
let ataquesKukamonEnemigo
let botonFuego
let botonAgua
let botonTierra
let botones = []
let indexAtaqueJugador
let indexAtaqueEnemigo
let victoriasJugador = 0
let victoriasEnemigo = 0
let vidasJugador = 3
let vidasEnemigo = 3
let lienzo = mapa.getContext("2d")
let intervalo
let mapaBackground = new Image()
mapaBackground.src ='Assets/kukamap.png'
let alturaQueBuscamos
let anchoDelMapa = window.innerWidth - 20
const anchoMaximoDelMapa = 350

if(anchoDelMapa > anchoMaximoDelMapa) {
    anchoDelMapa = anchoMaximoDelMapa - 20
}

alturaQueBuscamos = anchoDelMapa * 600 / 800

mapa.width = anchoDelMapa
mapa.height = alturaQueBuscamos


class Kukamon {
    constructor(nombre, foto, vida, fotoMapa) {
        this.nombre = nombre
        this.foto = foto
        this.vida = vida
        this.ataques = []
        this.ancho = 60
        this.alto = 60
        this.x = aleatorio(0, mapa.width - this.ancho)
        this.y = aleatorio(0, mapa.height - this.alto)
        this.mapaFoto = new Image()
        this.mapaFoto.src = fotoMapa
        this.velocidadX = 0
        this.velocidadY = 0
    }

    pintarKukamon() {
        lienzo.drawImage(
        this.mapaFoto,
        this.x,
        this.y,
        this.ancho,
        this.alto
    )
    }
}

let vagiquirt = new Kukamon('Vagiquirt', './Assets/puchamon.png', 5, 'Assets/puchamon-pelea.png')
let miacalifak = new Kukamon('Miacalifak', './Assets/vagiquirtç.png', 5, 'Assets/vagiquirtç-pelea.png')
let rapicum = new Kukamon('Rapicum', './Assets/descarga.png', 5, 'Assets/descarga-pelea.png')

let vagiquirtEnemigo = new Kukamon('Vagiquirt', './Assets/puchamon.png', 5, 'Assets/puchamon-pelea.png')
let miacalifakEnemigo = new Kukamon('Miacalifak', './Assets/vagiquirtç.png', 5, 'Assets/vagiquirtç-pelea.png')
let rapicumEnemigo = new Kukamon('Rapicum', './Assets/descarga.png', 5, 'Assets/descarga-pelea.png')


vagiquirt.ataques.push(
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '🌱', id: 'boton-tierra' }
)

vagiquirtEnemigo.ataques.push(
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '🌱', id: 'boton-tierra' }
)

miacalifak.ataques.push(
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '🌱', id: 'boton-tierra' }
)

miacalifakEnemigo.ataques.push(
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '💦', id: 'boton-agua' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '🌱', id: 'boton-tierra' }
)

rapicum.ataques.push(
    { nombre: '🌱', id: 'boton-tierra' },
    { nombre: '🌱', id: 'boton-tierra' },
    { nombre: '🌱', id: 'boton-tierra' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '💦', id: 'boton-agua' }
)

rapicumEnemigo.ataques.push(
    { nombre: '🌱', id: 'boton-tierra' },
    { nombre: '🌱', id: 'boton-tierra' },
    { nombre: '🌱', id: 'boton-tierra' },
    { nombre: '🔥', id: 'boton-fuego' },
    { nombre: '💦', id: 'boton-agua' }
)

kukamones.push(vagiquirt, miacalifak, rapicum)

function iniciarJuego() {
    sectionSeleccionarAtaque.style.display = 'none'
    sectionVerMapa.style.display = 'none'

    kukamones.forEach((kukamon) => {
        opcionDeKukamones = `
        <input type="radio" name="kuka" id=${kukamon.nombre} />
        <label class="tarjeta-de-kukamon" for=${kukamon.nombre}>
            <p>${kukamon.nombre}</p>
            <img src=${kukamon.foto} alt=${kukamon.nombre}>
        </label>
        `
        contenedorTarjetas.innerHTML += opcionDeKukamones

        inputVagiquirt = document.getElementById('Vagiquirt')
        inputMiacalifak = document.getElementById('Miacalifak')
        inputRapicum = document.getElementById('Rapicum')
    })

    botonKukaJugador.addEventListener('click', seleccionarKukaJugador)
    botonReiniciar.addEventListener('click', reiniciarJuego)
}

function seleccionarKukaJugador() {
    sectionSeleccionarKuka.style.display = 'none'

    if (inputVagiquirt.checked) {
        spanKukaJugador.innerHTML = inputVagiquirt.id
        kukaJugador = inputVagiquirt.id
    } else if (inputMiacalifak.checked) {
        spanKukaJugador.innerHTML = inputMiacalifak.id
        kukaJugador = inputMiacalifak.id
    } else if (inputRapicum.checked) {
        spanKukaJugador.innerHTML = inputRapicum.id
        kukaJugador = inputRapicum.id
    } else {
        alert('Selecciona una kuka')
    }
    extraerAtaques(kukaJugador)
    sectionVerMapa.style.display = 'flex'
    iniciarMapa()
}

function extraerAtaques(kukaJugador) {
    let ataques
    for (let i = 0; i < kukamones.length; i++) {
        if (kukaJugador === kukamones[i].nombre) {
            ataques = kukamones[i].ataques
        }
    }
    mostrarAtaques(ataques)
}

function mostrarAtaques(ataques) {
    ataques.forEach((ataque) => {
        ataquesKukamon = `
        <button id=${ataque.id} class="boton-de-ataque BAtaque">${ataque.nombre}</button>
        `
        contenedorAtaques.innerHTML += ataquesKukamon
    })

    botonFuego = document.getElementById('boton-fuego')
    botonAgua = document.getElementById('boton-agua')
    botonTierra = document.getElementById('boton-tierra')
    botones = document.querySelectorAll('.BAtaque')
}

function secuenciaAtaque() {
    botones.forEach((boton) => {
        boton.addEventListener('click', (e) => {
            if (e.target.textContent === '🔥'){
                ataqueJugador.push('FUEGO')
                console.log(ataqueJugador)
                boton.style.background = '#112f58' 
                boton.disabled = true
            } else if (e.target.textContent === '💦') {
                ataqueJugador.push('AGUA')
                console.log(ataqueJugador)
                boton.style.background = '#112f58'
                boton.disabled = true

            } else {
                ataqueJugador.push('TIERRA')
                console.log(ataqueJugador)
                boton.style.background = '#112f58'
                boton.disabled = true

            }
            ataqueAleatorioEnemigo()
        })
    })

}

function seleccionarKukaEnemigo(enemigo) {
    spanKukaEnemigo.textContent = enemigo.nombre
    ataquesKukamonEnemigo = enemigo.ataques
    secuenciaAtaque()
}

function ataqueAleatorioEnemigo() {
    console.log('Ataques enemigo', ataquesKukamonEnemigo);
    let ataqueAleatorio = aleatorio(0, ataquesKukamonEnemigo.length -1)
    
    if (ataqueAleatorio == 0 || ataqueAleatorio ==1) {
        ataqueEnemigo.push('FUEGO')
    } else if (ataqueAleatorio == 3 || ataqueAleatorio == 4) {
        ataqueEnemigo.push('AGUA')
    } else {
        ataqueEnemigo.push('TIERRA')
    }
    console.log(ataqueEnemigo)
    iniciarPelea()
}

function iniciarPelea(){
    if (ataqueJugador.length === 5) {
        combate()
    }
}

function indexAmbosOponentes(jugador, enemigo) {
    indexAtaqueJugador = ataqueJugador[jugador]
    indexAtaqueEnemigo = ataqueEnemigo[enemigo]
}

function combate() {
    for (let index = 0; index < ataqueJugador.length; index++) {
        if(ataqueJugador[index] === ataqueEnemigo[index]) {
            indexAmbosOponentes(index, index)
            crearMensaje("EMPATE")
        } else if (ataqueJugador[index] === 'FUEGO' && ataqueEnemigo[index] === 'TIERRA') {
            indexAmbosOponentes(index, index)
            crearMensaje("GGEZ")
            victoriasJugador++
            spanVidasJugador.innerHTML = victoriasJugador
        } else if (ataqueJugador[index] === 'AGUA' && ataqueEnemigo[index] === 'FUEGO') {
            indexAmbosOponentes(index, index)
            crearMensaje("ROMPEPUSSYS")
            victoriasJugador++
            spanVidasJugador.innerHTML = victoriasJugador
        } else if (ataqueJugador[index] === 'TIERRA' && ataqueEnemigo[index] === 'AGUA') {
            indexAmbosOponentes(index, index)
            crearMensaje("LO PREÑASTE")
            victoriasJugador++
            spanVidasJugador.innerHTML = victoriasJugador
        } else {
            indexAmbosOponentes(index, index)
            crearMensaje("MAMASTE")
            victoriasEnemigo++
            spanVidasEnemigo.innerHTML = victoriasEnemigo
        }
    }

    revisarVidas()
}

function revisarVidas() {
    if (victoriasJugador === victoriasEnemigo) {
        crearMensajeFinal("Ni él ni tú.")
    } else if (victoriasJugador > victoriasEnemigo) {
        crearMensajeFinal("EZ")
    } else {
        crearMensajeFinal("MAMASTE")

    }
}

function crearMensaje(resultado) {
    let nuevoAtaqueDelJugador = document.createElement('p')
    let nuevoAtaqueDelEnemigo = document.createElement('p')

    sectionMensajes.innerHTML = resultado
    nuevoAtaqueDelJugador.innerHTML = indexAtaqueJugador
    nuevoAtaqueDelEnemigo.innerHTML = indexAtaqueEnemigo

    ataquesDelJugador.appendChild(nuevoAtaqueDelJugador)
    ataquesDelEnemigo.appendChild(nuevoAtaqueDelEnemigo)
}

function crearMensajeFinal(resultadoFinal) {
    sectionMensajes.innerHTML = resultadoFinal

    sectionReiniciar.style.display = 'block'
}

function reiniciarJuego() {
    location.reload()
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function pintarCanvas() {
    kukaJugadorObjeto.x = kukaJugadorObjeto.x + kukaJugadorObjeto.velocidadX
    kukaJugadorObjeto.y = kukaJugadorObjeto.y + kukaJugadorObjeto.velocidadY
    lienzo.clearRect(0, 0, mapa.width, mapa.height)
    lienzo.drawImage(
        mapaBackground,
        0,
        0,
        mapa.width,
        mapa.height
    )
    kukaJugadorObjeto.pintarKukamon()
    vagiquirtEnemigo.pintarKukamon()
    miacalifakEnemigo.pintarKukamon()
    rapicumEnemigo.pintarKukamon()
    if(kukaJugadorObjeto.velocidadX !== 0 || kukaJugadorObjeto.velocidadY !== 0) {
        revisarColision(vagiquirtEnemigo)
        revisarColision(miacalifakEnemigo)
        revisarColision(rapicumEnemigo)
    }
}

function moverDerecha() {
    kukaJugadorObjeto.velocidadX = 5
}

function moverIzquierda() {
    kukaJugadorObjeto.velocidadX = -5
}

function moverAbajo() {
    kukaJugadorObjeto.velocidadY = 5
}

function moverArriba() {
    kukaJugadorObjeto.velocidadY = -5
}

function detenerMovimiento() {
    kukaJugadorObjeto.velocidadX = 0
    kukaJugadorObjeto.velocidadY = 0
}

function sePresionoUnaTecla(event) {
    switch (event.key) {
        case 'ArrowUp':
            moverArriba()
            break
        case 'ArrowDown':
            moverAbajo()
            break
        case 'ArrowLeft':
            moverIzquierda()
            break
        case 'ArrowRight':
            moverDerecha()
            break
        default:
            break;
    }
}

function iniciarMapa() {

    kukaJugadorObjeto = obtenerObjetoKuka(kukaJugador)
    intervalo = setInterval(pintarCanvas, 50)

    window.addEventListener('keydown', sePresionoUnaTecla)

    window.addEventListener('keyup', detenerMovimiento)
}

function obtenerObjetoKuka() {
    for (let i = 0; i < kukamones.length; i++) {
        if (kukaJugador === kukamones[i].nombre) {
            return kukamones[i]
        }
    }
}

function revisarColision(enemigo) {
    const arribaEnemigo = enemigo.y
    const abajoEnemigo = enemigo.y + enemigo.alto
    const derechaEnemigo = enemigo.x + enemigo.ancho
    const izquierdaEnemigo = enemigo.x

    const arribaKuka = 
        kukaJugadorObjeto.y
    const abajoKuka = 
        kukaJugadorObjeto.y + kukaJugadorObjeto.alto
    const derechaKuka = 
        kukaJugadorObjeto.x + kukaJugadorObjeto.ancho
    const izquierdaKuka = 
        kukaJugadorObjeto.x

    if(
        abajoKuka < arribaEnemigo ||
        arribaKuka > abajoEnemigo ||
        derechaKuka < izquierdaEnemigo ||
        izquierdaKuka > derechaEnemigo  
    ) {
        return;
    }

    detenerMovimiento()
    clearInterval(intervalo)
    console.log('se detecto una colision');
    sectionSeleccionarAtaque.style.display = 'flex'
    sectionVerMapa.style.display = 'none'
    seleccionarKukaEnemigo(enemigo)
}

window.addEventListener('load', iniciarJuego)