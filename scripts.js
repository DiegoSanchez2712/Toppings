const primero = document.getElementById('cristo-redentor')
const segundo = document.getElementById('machu-picchu')
const tercero = document. getElementById('muralla-china')
const cuarto = document.getElementById('taj-mahal')

primero.addEventListener('click', function() {
    document.body.style.background = "url('img/Cristo-redentor.jpg') center / cover no-repeat";
})

segundo.addEventListener('click', function() {
    document.body.style.background = "url('img/Machu-picchu.jpg') center / cover no-repeat";
})

tercero.addEventListener('click', function() {
    document.body.style.background = "url('img/Muralla-china.webp') center / cover no-repeat";
})

cuarto.addEventListener('click', function() {
    document.body.style.background = "url('img/Taj-mahal.jpg') center / cover no-repeat";
})