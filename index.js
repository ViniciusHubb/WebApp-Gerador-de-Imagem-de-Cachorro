import axios from 'axios';

async function init() {
    const resposta = await axios.get('https://dog.ceo/api/breeds/image/random')
    console.log(resposta.data)
}

init()