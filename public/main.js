const yearEl = document.getElementById('year')
const form = document.getElementById('age-form')
const dobInput = document.getElementById('dob')
const statusEl = document.getElementById('status')
const resultsEl = document.getElementById('results')
const ageTextEl = document.getElementById('age-text')
const yearsEl = document.getElementById('years')
const monthsEl = document.getElementById('months')
const daysEl = document.getElementById('days')
const nextBirthdayTextEl = document.getElementById('next-birthday-text')

// Footer year
if (yearEl) {
  yearEl.textContent = new Date().getFullYear()
}

// Ensure the date picker can't select a future date
if (dobInput) {
  const today = new Date()
  const yyyy = today.getFullYear()
  const mm = String(today.getMonth() + 1).padStart(2, '0')
  const dd = String(today.getDate()).padStart(2, '0')
  dobInput.max = `${yyyy}-${mm}-${dd}`
}

function setStatus(message, type = '') {
  statusEl.textContent = message
  statusEl.className = 'status'
  if (type) {
    statusEl.classList.add(type)
  }
}

function calculateAge(fromDate, toDate) {
  let years = toDate.getFullYear() - fromDate.getFullYear()
  let months = toDate.getMonth() - fromDate.getMonth()
  let days = toDate.getDate() - fromDate.getDate()

  if (days < 0) {
    // borrow days from previous month
    const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0)
    days += prevMonth.getDate()
    months -= 1
  }

  if (months < 0) {
    months += 12
    years -= 1
  }

  return { years, months, days }
}

function getNextBirthdayInfo(dob, today) {
  const currentYear = today.getFullYear()
  let nextBirthday = new Date(currentYear, dob.getMonth(), dob.getDate())

  if (nextBirthday < today) {
    nextBirthday = new Date(currentYear + 1, dob.getMonth(), dob.getDate())
  }

  const oneDayMs = 24 * 60 * 60 * 1000
  const diffDays = Math.round(
    (nextBirthday.setHours(0, 0, 0, 0) - today.setHours(0, 0, 0, 0)) /
      oneDayMs
  )

  return { nextBirthday, daysUntil: diffDays }
}

if (form && dobInput) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const value = dobInput.value
    if (!value) {
      setStatus('Please select your date of birth.', 'error')
      resultsEl.hidden = true
      return
    }

    const dob = new Date(value + 'T00:00:00')
    const now = new Date()

    // Reset time for consistent comparisons
    const today = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
      0
    )

    if (dob > today) {
      setStatus('Your date of birth cannot be in the future.', 'error')
      resultsEl.hidden = true
      return
    }

    setStatus('', '')

    const { years, months, days } = calculateAge(dob, today)

    yearsEl.textContent = years
    monthsEl.textContent = months
    daysEl.textContent = days

    const ageParts = []
    if (years > 0) ageParts.push(`${years} year${years !== 1 ? 's' : ''}`)
    if (months > 0) ageParts.push(`${months} month${months !== 1 ? 's' : ''}`)
    if (days > 0 || ageParts.length === 0)
      ageParts.push(`${days} day${days !== 1 ? 's' : ''}`)

    ageTextEl.textContent = ageParts.join(', ')

    const { nextBirthday, daysUntil } = getNextBirthdayInfo(
      new Date(dob),
      new Date(today)
    )

    const nextBirthdayDateStr = nextBirthday.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })

    if (daysUntil === 0) {
      nextBirthdayTextEl.textContent =
        'Happy birthday! Today is your birthday.'
    } else {
      nextBirthdayTextEl.textContent = `Your next birthday is on ${nextBirthdayDateStr} — in ${daysUntil} day${
        daysUntil !== 1 ? 's' : ''
      }.`
    }

    resultsEl.hidden = false
  })
}

