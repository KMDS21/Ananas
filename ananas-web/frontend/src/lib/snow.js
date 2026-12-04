/**
 * Seasonal snow layer: runs for the whole of December (local time), then
 * removes itself. The visitor's choice is remembered under `ananas-snow`.
 */
export const isChristmasSeason = (d = new Date()) => d.getMonth() === 11

const KEY = 'ananas-snow'
export const SNOW_EVENT = 'ananas-snow-change'

const storage = () => {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

/** Snow falls unless the visitor has turned it off. */
export const readSnowPref = () => storage()?.getItem(KEY) !== 'off'

/** Remember the choice, mirror it on <html> so CSS cuts the layer at once, and tell the components. */
export const applySnowPref = (on) => {
  storage()?.setItem(KEY, on ? 'on' : 'off')
  document.documentElement.setAttribute('data-snow', on ? 'on' : 'off')
  window.dispatchEvent(new Event(SNOW_EVENT))
}
