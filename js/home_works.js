
const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const regExp = /^[a-z0-9._%+-]+@gmail\.com$/

gmailButton.onclick = () => {
    if (regExp.test(gmailInput.value)) {
        gmailResult.innerHTML = "Валидация прошла успешно"
        gmailResult.style.color = "green"
    } else {
        gmailResult.innerHTML = "Ошибка введите почту"
        gmailResult.style.color = "red"
    }
}

const childBlock = document.querySelector('.child_block')
const parentBlock = document.querySelector('.parent_block')

let positionX = 0, 
topY = 0;

const offsetWidth = parentBlock.clientWidth - childBlock.clientWidth
let offsetY = parentBlock.clientHeight - childBlock.clientHeight


const moveBlock = () => {
    if (positionX < offsetWidth && topY === 0) {
        positionX++
        childBlock.style.left = `${positionX}px`
        requestAnimationFrame(moveBlock)
    } 
    else if (positionX >= offsetWidth && topY < offsetY) {
        topY++
        childBlock.style.top = `${topY}px`
        requestAnimationFrame(moveBlock)
    } 
    else if (positionX > 0 && topY >= offsetY) {
        positionX--
        childBlock.style.left = `${positionX}px`
        requestAnimationFrame(moveBlock)
    } 
    else if (topY > 0 && positionX === 0) {
        topY--
        childBlock.style.top = `${topY}px`
        requestAnimationFrame(moveBlock)
    }
}

moveBlock()


// ---------------- home work number 2 --------------------- //

const secondsDisplay = document.querySelector('#seconds')
const startBtn = document.querySelector('#start')
const stopBtn = document.querySelector('#stop')
const resetBtn = document.querySelector('#reset')

let timerId = null 
let count = 0      

startBtn.onclick = () => {
    if (!timerId) {
        timerId = setInterval(() => {
            count++
            secondsDisplay.innerHTML = count
        }, 1000)
    }
}

stopBtn.onclick = () => {
    clearInterval(timerId)
    timerId = null 
}
resetBtn.onclick = () => {
    clearInterval(timerId)
    timerId = null
    count = 0
    secondsDisplay.innerHTML = count
}


const list = document.querySelector('.characters-list');

const request = new XMLHttpRequest();

request.open('GET', '../data/characters.json'); 
request.send();

request.onload = () => {
    if (request.status === 200) {
        const data = JSON.parse(request.response);
        data.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('character-card'); 
            card.innerHTML = `
                <div class="character-photo">
                    <img src="${item.person_photo}" alt="${item.name}">
                </div>
                <h3>${item.name}</h3>
                <p><b>Роль:</b> ${item.occupation}</p>
                <span><b>Возраст:</b> ${item.age}</span>
            `;
            list.append(card);
        });
    }
};
const bioRequest = new XMLHttpRequest();

bioRequest.open('GET', '../data/bio.json'); 
bioRequest.send();

bioRequest.onload = () => {
    if (bioRequest.status === 200) {
        console.log('--- Мои данные ---', JSON.parse(bioRequest.response));
    }
};


