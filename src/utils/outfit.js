export function kToC(k) {
  return Math.round((k - 273.15) * 10) / 10
}

export function outfitAdvice(tempC, conditionMain) {
  const tips = []

  if (conditionMain?.toLowerCase().includes('rain')) tips.push('Take an umbrella')
  if (conditionMain?.toLowerCase().includes('snow')) tips.push('Wear warm boots and gloves')
  if (conditionMain?.toLowerCase().includes('clear')) tips.push('Sunglasses suggested')

  if (tempC <= 5) tips.push('Heavy jacket, scarf')
  else if (tempC <= 12) tips.push('Jacket or warm layers')
  else if (tempC <= 20) tips.push('Light jacket or long sleeves')
  else if (tempC <= 28) tips.push('T-shirt and breathable fabrics')
  else tips.push('Very hot: hydrate and wear light clothing')

  if (tips.length === 0) tips.push('Dress comfortably for the weather')

  return Array.from(new Set(tips)).slice(0, 3)
}
