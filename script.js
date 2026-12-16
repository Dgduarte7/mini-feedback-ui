/*
 * Feedback UI
 * O usuário escolhe uma das três notas (emoji + texto) e envia.
 * Ao enviar, o painel é trocado por uma mensagem de agradecimento
 * mostrando a nota escolhida.
 */

const ratings = document.querySelectorAll('.rating')
const ratingsContainer = document.querySelector('.ratings-container')
const sendBtn = document.querySelector('#send')
const panel = document.querySelector('#panel')

// Nota padrão: a opção que já vem marcada no HTML
let selectedRating = 'Satisfied'

// Um único "ouvinte" no container (delegação de eventos) em vez de um por nota.
// O clique pode cair na imagem ou no texto, então tratamos os dois casos.
ratingsContainer.addEventListener('click', (e) => {
    if(e.target.parentNode.classList.contains('rating') && e.target.nextElementSibling) {
        // Clicou na imagem: o texto da nota é o elemento seguinte (<small>)
        removeActive()
        e.target.parentNode.classList.add('active')
        selectedRating = e.target.nextElementSibling.innerHTML
    } else if(
        e.target.parentNode.classList.contains('rating') &&
        e.target.previousSibling &&
        e.target.previousElementSibling.nodeName === 'IMG'
    ) {
        // Clicou no texto: ele mesmo é a nota
        removeActive()
        e.target.parentNode.classList.add('active')
        selectedRating = e.target.innerHTML
    }

})

// Envio: substitui o conteúdo do painel pela tela de agradecimento
sendBtn.addEventListener('click', (e) => {
    panel.innerHTML = `
        <i class="fas fa-heart"></i>
        <strong>Thank You!</strong>
        <br>
        <strong>Feedback: ${selectedRating}</strong>
        <p>We'll use your feedback to improve our customer support</p>
    `
})

// Desmarca todas as notas antes de marcar a nova
function removeActive() {
    for(let i = 0; i < ratings.length; i++) {
        ratings[i].classList.remove('active')
    }
}
