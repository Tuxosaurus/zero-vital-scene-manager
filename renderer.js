async function fetchConfig(file) {
  const response = await fetch(file)

  // stop if there's a problem or the file is missing
  if (!response.ok) {
    return false
  }

  return response.json()
}

// populate select tags
fetchConfig("./config-index.json").then((config) => {
  for (let [key, categories] of Object.entries(config)) {
    for (let [category, items] of Object.entries(categories)) {
      const group = document.createElement("optgroup")
      group.setAttribute("label", category)

      items.forEach((item) => {
        const option = document.createElement("option")
        option.setAttribute("value", Object.keys(item))
        option.textContent = Object.values(item)
        group.appendChild(option)
      })

      if (key === "games") {
        document.getElementById("game").appendChild(group)
      } else {
        document.getElementById("left-flag").appendChild(group)
        const group2 = group.cloneNode(true)
        document.getElementById("right-flag").appendChild(group2)
      }
    }
  }

  // then prefill with existing values
  prefillForm()
})

// create config-scene.json file upon form submition
const createConfigFileForm = document.getElementById("create-config-file")
createConfigFileForm.addEventListener("submit", async (event) => {
  event.preventDefault()
  const formData = new FormData(createConfigFileForm)
  const content = createConfigContent(formData)
  await configFiles.createConfigFile(content)

  const reminder = document.getElementById("reminder")
  reminder.classList.add("shine")
  setTimeout(() => {
    reminder.classList.remove("shine")
  }, 800)
})

// create config-scene.json content
const createConfigContent = (data) => {
  const length = Array.from(data.keys()).length

  if (length <= 0) {
    return null
  }

  let i = 1
  let output = "{\n"

  for (const [key, value] of data) {
    output += `"${key}": "${value}"${i < length ? ",\n" : ""}`

    i++
  }

  output += "\n}"

  return output
}

// prefill if a config file already exists
const prefillForm = async () => {
  const configFile = await configFiles.readConfigFile()

  if (configFile != "") {
    const config = await JSON.parse(configFile)

    for (let [key, value] of Object.entries(config)) {
      const elt = document.getElementById(key)

      if (elt) {
        if (elt.nodeName === "SELECT") {
          const option = elt.querySelector(`option[value="${value ?? ""}"]`)
          if (option) {
            option.selected = true
          }
        } else {
          elt.setAttribute("value", value ?? "")
        }
      }
    }
  } else {
    console.log("config-scene.json is either missing or couldn’t be read.")
  }
}

// increment score
function increment(side) {
  document.getElementById(`${side}-score`).value++
}

// decrement score
function decrement(side) {
  document.getElementById(`${side}-score`).value--
}

// reset score
function resetScore(side) {
  document.getElementById(`${side}-score`).value = 0
}

// reset all
function resetAll(side) {
  document.getElementById(`${side}-name`).value = ""
  document.getElementById(`${side}-score`).value = 0
  document.getElementById(`${side}-flag`).firstElementChild.selected = true
  document.getElementById(`${side}-bracket`).firstElementChild.selected = true
}

// swap sides
function swap() {
  ;["name", "score", "flag", "bracket"].forEach((item) => {
    const leftElt = document.getElementById(`left-${item}`)
    const rightElt = document.getElementById(`right-${item}`)
    const leftValue = leftElt.value
    const rightValue = rightElt.value

    leftElt.value = rightValue
    rightElt.value = leftValue
  })
}

onkeydown = (event) => {
  if (event.target.nodeName === "BUTTON" && ["Enter", " "].includes(event.key)) {
    event.target.classList.add("active")
  }
}

onkeyup = (event) => {
  if (event.target.nodeName === "BUTTON" && ["Enter", " "].includes(event.key)) {
    event.target.classList.remove("active")
  }
}
