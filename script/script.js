const puzzle = document.getElementById('puzzle')
let tiles = []


const initilizeGame = () => {
    tiles = [...Array(15).keys()].map(i => i + 1)
    tiles.push(null)
    // shuffle()
    randomTile()
}

const randomTile = () => {
    puzzle.innerHTML = ''
    tiles.forEach((tile, i) => {
        const tileElement = document.createElement('div')
        tileElement.classList = tile ? 'tile' : 'tile empty'
        tileElement.addEventListener('click', () => moveTile(i))
        puzzle.appendChild(tileElement)
    })
}