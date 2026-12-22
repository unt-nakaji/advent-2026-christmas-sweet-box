/** crypto.randomUUID は http のLAN接続では使えないため、getRandomValues で生成する */
export const createId = (): string =>
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')

const SERIAL_KEY = 'christmas-sweet-box:serial'

/** サーバーがないため、連番はこのブラウザで発行した順に数える */
function nextSerial(): number {
  try {
    const serial = (Number(localStorage.getItem(SERIAL_KEY)) || 0) + 1
    localStorage.setItem(SERIAL_KEY, String(serial))
    return serial
  } catch {
    return 1
  }
}

export const createCalendarId = (): string =>
  `${String(nextSerial()).padStart(3, '0')}-${createId().slice(0, 8)}`
