async function fetchConfig() {
  const response = await fetch("../../config-scene.json")

  // stop if there's a problem or the file is missing
  if (!response.ok) {
    return false
  }

  return response.json()
}

const fetcher = (scene = "") => {
  fetchConfig().then((config) => {
    for (let [key, value] of Object.entries(config)) {
      const elt = document.getElementById(key)
      const val = value ?? ""

      if (elt) {
        elt.classList.remove("updated")

        if (val !== elt.textContent) {
          elt.classList.add("updated")
        }

        const images = scene === "scoreboard" ? ["left-flag", "right-flag"] : ["game"]
        if (images.includes(key)) {
          const img = elt.querySelector("img") ?? document.createElement("img")
          img.classList.remove("updated")

          if (val != img.getAttribute("alt")) {
            img.classList.add("updated")
          }

          if (val != "") {
            const folder = key === "game" ? "games" : "flags"
            const ext = key === "game" ? "png" : "svg"
            img.setAttribute("src", `./img/${folder}/${val}.${ext}`)
          } else {
            img.setAttribute("src", "")
          }

          img.setAttribute("alt", val)
          elt.appendChild(img)
        } else {
          elt.textContent = val
        }
      }
    }
  })
}
