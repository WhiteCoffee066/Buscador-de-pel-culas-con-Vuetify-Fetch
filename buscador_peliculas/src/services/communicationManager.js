export async function cercar(text) {

    const url = `http://www.omdbapi.com/?s=${text}&apikey=336857dc`

    const resposta = await fetch(url)

    const dades = await resposta.json()

    return dades.Search
}


export async function info(textId) {

    const url = `https://www.omdbapi.com/?i=${textId}&apikey=336857dc`

    const resposta = await fetch(url)

    const dades = await resposta.json()

    return dades
}
    