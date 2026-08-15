import './style.css'

const updatesButton = document.querySelector('#updates-button')
const confirmation = document.querySelector('#confirmation')
const year = document.querySelector('#year')

if (year) year.textContent = new Date().getFullYear()

updatesButton?.addEventListener('click', () => {
  if (!confirmation) return
  confirmation.textContent = "You're on the list — thanks."
  updatesButton.textContent = "You're on the list"
  updatesButton.disabled = true
})
