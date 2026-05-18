const name_div = document.getElementById("nameInput")
const text_name = document.getElementById("texte_name")
const identifie = document.getElementById("identifie")
const error = document.querySelector(".error-msg")
const radio = document.getElementById("radio_option")
const form = document.querySelector("#contactForm")
const message = document.getElementById("message")
const anonyme = document.getElementById("anonymous")

identifie.addEventListener("click", function () {
    name_div.style.display = "inline-block"
}
)

anonyme.addEventListener("click", function () {

    name_div.style.display = "none"
    text_name.value = ""
})


async function postData(data) {
    const donnee = await fetch("https://serveur-test-9ezd.onrender.com/", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: {
            "data": JSON.stringify(data)
        }
    })
    const json = await donnee.json()
    console.log(json)

    return json

}

form.addEventListener("submit", async (e) => {

    e.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    if ((data.mode == "anonyme" && data.message != "") || (data.mode == "identifie" && data.name != "" && data.message != "")) {
        console.log(data)
        const res = await postData({ ...data, date: new Date() })
        message.value = ""
        text_name.value = ""
        error.style.display = "none"
    }
    else {
        error.style.display = "inline-block"
        error.textContent = "Veuillez renseignez tous les champs"
    }
})