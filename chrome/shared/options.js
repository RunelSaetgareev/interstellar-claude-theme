const controls = [...document.querySelectorAll('input')]
const status = document.getElementById('status')

function showValue(control) {
  const output = document.getElementById(control.id + '-value')
  output.value = control.id === 'speed'
    ? (control.valueAsNumber === 0 ? 'Paused' : control.value + '×')
    : Math.round(control.valueAsNumber * 100) + '%'
}

chrome.storage.local.get(controls.map(control => control.id)).then(settings => {
  for (const control of controls) {
    control.value = settings[control.id] ?? control.defaultValue
    showValue(control)
    control.addEventListener('input', () => showValue(control))
    control.addEventListener('change', async () => {
      try {
        await chrome.storage.local.set({ [control.id]: control.valueAsNumber })
        status.textContent = 'Saved'
      } catch {
        status.textContent = 'Could not save setting'
      }
    })
  }
}).catch(() => { status.textContent = 'Could not load settings' })
