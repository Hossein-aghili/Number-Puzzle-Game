const puzzle = document.getElementById('puzzle')
let tiles = []


const initilizeGame = () => {
   tiles = [...Array(15).keys()].map(i => i + 1)
    tiles.push(null)
    renderTile()
}

const renderTile = () => {
        puzzle.innerHTML = ''
   tiles.forEach((tile, i) => {
        const tilesElement = document.createElement('div')
        tilesElement.classList = tile ? 'tile' : 'tile empty'
        tilesElement.textContent = tile
        tilesElement.addEventListener('click', () => moveTile(i))
        puzzle.appendChild(tilesElement)
    })
}
const moveTile = (index) => {
    const emptyIndex = tiles.indexOf(null)
    const validMoves = [emptyIndex - 1, emptyIndex + 1, emptyIndex - 4, emptyIndex + 4]
    if (validMoves.includes(index) && !(emptyIndex % 4 === 0 && index % 4 === 3) && !(emptyIndex % 4 === 3 && index % 4 === 0)) {
        tiles[emptyIndex] = tiles[index]
        tiles[index] = null
        renderTile()
    }
}
initilizeGame()