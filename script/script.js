const puzzle = document.getElementById('puzzle')
let tiles = []


const initilizeGame = () => {
    tiles = [...Array(15).keys()].map(i => i + 1)
    tiles.push(null)
    // shuffle()
    renderTile()
}

const renderTile = () => {
    puzzle.innerHTML = ''
    tiles.forEach((tile, i) => {
        const tileElement = document.createElement('div')
        tileElement.classList = tile ? 'tile' : 'tile empty'
        tileElement.addEventListener('click', () => moveTile(i))
        puzzle.appendChild(tileElement)
    })
}
const moveTile = (index) => {
    const emptyIndex = tiles.indexOf(null)
    const validMoves = [emptyIndex - 1, emptyIndex + 1, emptyIndex - 4, emptyIndex + 4]
    if (validMoves.includes(index) && !(emptyIndex % 4 === 0 && index % 4 === 3) && !(emptyIndex % 4 === 3 && index % 4 === 0)) {
        tiles[emptyIndex] = tiles[index]
        tiles[index] = null
        renderTiles()
    }
}
initilizeGame()