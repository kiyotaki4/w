
const playground = document.querySelector('.playground') //берем див который в хтмл
const row = 10 //строки
const col = 10 //колонки

let heroRow = 0 //координаты героя
let heroCol = 0 //координаты героя
let heroAvatar = ['🍌','🍒','🍏','🥝','🍈','🍊']
let visited = new Set();
let playgroundMassiv = []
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
    // c.classList.remove('hero')
  }) //всем клеткам даем звездочки!

  const heroCell = document.querySelector( //это пиздец непонятно что но я препдологаю что мы делаем так что по классу клетки можно было определить ее координаты.и если координаты совпали то мы там пишем героя
    `.play[data-row="${heroRow}"][data-col="${heroCol}"]`
  )
  heroCell.textContent = heroAvatar[Math.floor(Math.random()*heroAvatar.length)]
  heroCell.classList.add('hero')
  visited.add(`${heroRow},${heroCol}`)
}


function moveHero() { // обновляем позицию двигаеися
  
  const possible = playgroundMassiv.filter(([r,c])=>r<row && c<col && !visited.has(`${r},${c}`)
  )

  // heroRow = (heroRow + Math.floor(Math.random()*10)) % row
  // heroCol = (heroCol + Math.floor(Math.random()*10)) % col
  if(possible.length===0){
    visited.clear()
    playground.innerHTML = ''
    createField()
    // return
  }

   const [newRow,newCol] = possible[Math.floor(Math.random()*possible.length)]
   heroRow = newRow
   heroCol= newCol
  renderHero()
  
}

createField()
renderHero()
setInterval(moveHero, 500)
