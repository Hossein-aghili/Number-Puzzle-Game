const puzzle = document.getElementById('puzzle')
let tiles = []


const initilizeGame = () => {
    tiles = [...Array(15).keys()].map(i => i + 1)
    tiles.push(null)
    // shuffle()
    randomTile()
}
