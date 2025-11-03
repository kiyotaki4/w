
const up = document.querySelector('.button_up')
const left = document.querySelector('.button_left')
const right = document.querySelector('.button_right')
const down = document.querySelector('.button_down')
const larger = document.querySelector('.larger')
const playground = document.querySelector('.playground') //берем див который в хтмл
const row = 10 //строки
const col = 10 //колонки
let eated = 0;
let heroRow = 0 //координаты героя
let heroCol = 0 //координаты героя
let heroAvatar = ['🍌','🍒','🍏','🥝','🍈','🍊']
let visited = new Set();
let playgroundMassiv = []
const snakeBody = [
  [5,5]
]
let dx = 1;
let dy = 0;
function createField() { // создаём поле один раз
  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      const cell = document.createElement('div') //создаем див клетки и сразу ей задаем класс чтоб были стили
      cell.classList.add('play')
      cell.dataset.row = i //это я супер не ебу что такое
      cell.dataset.col = j
      playground.appendChild(cell) //в поле добавляем эти дивы клеток
      playgroundMassiv.push([i,j])
    }
  }
}

function renderChanges(tailToRemove,headToAdd) { // рендерим героя?
  if(tailToRemove){
  const tailCell= document.querySelector(`.play[data-row="${tailToRemove[0]}"][data-col="${tailToRemove[1]}"]`) //всем клеткам даем звездочки!
  if (tailCell){
    tailCell.textContent = ''

    tailCell.classList.remove('hero')
    
  }}

  
  const heroCell = document.querySelector( //это пиздец непонятно что но я препдологаю что мы делаем так что по классу клетки можно было определить ее координаты.и если координаты совпали то мы там пишем героя
    `.play[data-row="${headToAdd[0]}"][data-col="${headToAdd[1]}"]`
  )
  heroCell.textContent = heroAvatar[Math.floor(Math.random()*heroAvatar.length)]
  heroCell.classList.add('hero')

  

  

  // visited.add(`${heroRow},${heroCol}`)

}
up.addEventListener('click',()=>{
  dx =0
  dy =-1
})
left.addEventListener('click',()=>{
  dx =-1
  dy =0
})
right.addEventListener('click',()=>{
  dx =1
  dy =0
})
down.addEventListener('click',()=>{
  dx =0
  dy =1
})
larger.addEventListener('click',()=>{
  eated=1;
})
function moveHero() { // обновляем позицию двигаеися
  const tail = snakeBody[snakeBody.length-1]
  const oldHead = snakeBody[0]
  newHeadRow = (oldHead[0] + dy+row) % row
  newHeadCol = (oldHead[1] + dx+col) % col

    snakeBody.unshift([newHeadRow,newHeadCol])
  let removedTail = null
    if(!eated){
  removedTail = snakeBody.pop();
  }

  renderChanges(removedTail,snakeBody[0])
  eated = 0;
}

createField()
// renderHero()
setInterval(moveHero, 500)
