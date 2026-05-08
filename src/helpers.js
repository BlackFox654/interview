function onlyUnique(value, index, self) {
  return self.indexOf(value) === index;
}

function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

module.exports = { onlyUnique, randomInteger };
