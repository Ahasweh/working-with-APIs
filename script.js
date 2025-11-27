

// Fetch data

try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
        method:"GET", 
        headers: {'Content-type':'application/json'}})
    
    if (!response.ok){
        throw new Error(`\nRequest failed with status ${response.status} (${response.statusText})`)
    }
    const data = await response.json()
    console.log(data)
} catch(err){
    console.error("An error occurred while fetching activity data:", err.message);
} finally {
    console.log("Fetch attempt finished.")
}


// POST data

try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
        method:"POST",
        body: JSON.stringify(  {
            userId: 10,
            id: 1000,
            title: 'at nam consequatur ea labore ea harum',
            body:'cupiditate quo est a modi nesciunt soluta\n' +
                 'ipsa voluptas error itaque dicta in\n' +
                 'autem qui minus magnam et distinctio eum\n' +
                 'accusamus ratione error aut'
  }),
  headers: {'Content-type':'application/json'}
    })
    if (!response.ok){
        throw new Error(`\nRequest failed with status ${response.status} (${response.statusText})`)
    }
    const data = await response.json()
    console.log(data)
} catch(err){
    console.error("An error occurred while fetching activity data:", err.message);
} finally {
    console.log("POST attempt finished.")
}


// promise

const promise = new Promise((resolve, reject)=>{
    const success = Math.random() > 0.5
    if(success){
        resolve('operation successful')
    } else {
        reject ('operation failed')
    }
})

//promise.then(response => console.log(response))
// OR we can use await with try catch block
try {
    const response = await promise
    console.log(response)
} catch (error) {
    console.log(error)
}

