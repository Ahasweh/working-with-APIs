// Fetch data from API

fetch("https://dog.ceo/api/breeds/image/random")
    .then(response => response.json())
    //.then(data => console.log(data))
    .then( data => {
        const imageElement = document.createElement("img")
        imageElement.src = data.message
        imageElement.alt ='random dog image'
        document.getElementById('img-container').appendChild(imageElement)
    })
 

 