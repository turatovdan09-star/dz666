const somInput = document.querySelector('#som')
const usdInput = document.querySelector('#usd')
const eurInput = document.querySelector('#eur')
const error = document.querySelector('.converter_error')

function converter(element) {
    element.oninput = function () {
        const request = new XMLHttpRequest()
        request.open('GET', '../data/converter.json')
        request.send()

        request.onload = function () {
            if (request.status === 200) {
                const data = JSON.parse(request.response)

                if (error) {
                    error.innerHTML = ''
                }

                if (element.value === '') {
                    somInput.value = ''
                    usdInput.value = ''
                    eurInput.value = ''
                } else if (element.id === 'som') {
                    usdInput.value = (element.value / data.usd).toFixed(2)
                    eurInput.value = (element.value / data.eur).toFixed(2)
                } else if (element.id === 'usd') {
                    somInput.value = (element.value * data.usd).toFixed(2)
                    eurInput.value = (element.value * data.usd / data.eur).toFixed(2)
                } else if (element.id === 'eur') {
                    somInput.value = (element.value * data.eur).toFixed(2)
                    usdInput.value = (element.value * data.eur / data.usd).toFixed(2)
                }
            } else {
                if (error) {
                    error.style.color = 'red'
                    error.innerHTML = 'Ошибка'
                }
            }
        }
    }
}

converter(somInput)
converter(usdInput)
converter(eurInput)



const tabButtons = document.querySelectorAll('.tab_content_item')
const tabContents = document.querySelectorAll('.tab_content_block')

for (let i = 0; i < tabButtons.length; i++) {
    tabButtons[i].onclick = function () {
        for (let j = 0; j < tabButtons.length; j++) {
            tabButtons[j].classList.remove('tab_content_item_active')
            tabContents[j].style.display = 'none'
        }

        tabButtons[i].classList.add('tab_content_item_active')
        tabContents[i].style.display = 'flex'
    }
}

for (let i = 1; i < tabContents.length; i++) {
    tabContents[i].style.display = 'none'
}



const card = document.querySelector('.card')
const btnPrev = document.querySelector('#btn-prev')
const btnNext = document.querySelector('#btn-next')
let count = 1
function getCard(id) {
    fetch('https://jsonplaceholder.typicode.com/todos/' + id)
        .then((response) => response.json())
        .then((data) => {
            card.innerHTML = `
                <p>${data.title}</p>
                <span>${data.id}</span>
                <p>${data.completed}</p>
            `
        })
        .catch((error) => {
            console.log(error)
        })
}
getCard(count)
btnNext.onclick = function () {
    count = count + 1
    if (count > 200) {
        count = 1
    }
    getCard(count)
}
btnPrev.onclick = function () {
    count = count - 1
    if (count < 1) {
        count = 200
    }
    getCard(count)
}
fetch('https://jsonplaceholder.typicode.com/albums')
    .then((response) => response.json())
    .then((data) => {
        for (let i = 0; i < data.length; i++) {
            console.log('id: ' + data[i].id + ', title: ' + data[i].title)
        }
    })
    .catch((error) => {
        console.log(error)
    })
