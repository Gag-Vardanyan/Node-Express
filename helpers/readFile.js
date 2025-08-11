const fs = require('fs')
const path = require('path')

const readFile = (folder, file) => {
    const data = fs.readFile(path.join(__dirname, '..', folder, file))

    return data
}

module.exports = {
    readFile
}