export function translateRate(rate: string) {
  var parts = rate.split("_");
  var [first, second] = [parts[0], parts[1]]
  if (isNaN(Number(second))) {
    return `${first} ${second.toLowerCase()}`
  } else {
    return `${first}/${second} note`
  }

}