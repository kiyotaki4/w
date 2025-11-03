
const up = document.querySelector('.button_up')
const left = document.querySelector('.button_left')
const right = document.querySelector('.button_right')
const down = document.querySelector('.button_down')
const playground = document.querySelector('.playground') //берем див который в хтмл
const row = 10 //строки
const col = 10 //колонки

let heroRow = 0 //координаты героя
let heroCol = 0 //координаты героя
let heroAvatar = ['🍌','🍒','🍏','🥝','🍈','🍊']
let visited = new Set();
let playgroundMassiv = []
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

function renderHero() { // рендерим героя?
  document.querySelectorAll('.play').forEach(c => {
    // c.textContent = '*'
    c.classList.remove('hero_current')
  }) //всем клеткам даем звездочки!

  const heroCell = document.querySelector( //это пиздец непонятно что но я препдологаю что мы делаем так что по классу клетки можно было определить ее координаты.и если координаты совпали то мы там пишем героя
    `.play[data-row="${heroRow}"][data-col="${heroCol}"]`
  )
  heroCell.textContent = heroAvatar[Math.floor(Math.random()*heroAvatar.length)]
  heroCell.classList.add('hero')
  heroCell.classList.add('hero_current')
  visited.add(`${heroRow},${heroCol}`)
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

function moveHero() { // обновляем позицию двигаеися
  
  // const possible = playgroundMassiv.filter(([r,c])=>r<row && c<col && !visited.has(`${r},${c}`)
  // )

  heroRow = (heroRow + dy+row) % row
  heroCol = (heroCol + dx+col) % col
  // heroCol = (heroCol + Math.floor(Math.random()*10)) % col
  // if(possible.length===0){
  //   visited.clear()
  //   playground.innerHTML = ''
  //   createField()
  //   // return
  // }

  //  const [newRow,newCol] = possible[Math.floor(Math.random()*possible.length)]
  //  heroRow = newRow
  //  heroCol= newCol
  renderHero()
  
}

createField()
renderHero()
setInterval(moveHero, 500)
