let nombre="F";
let correo="F";
let pais="T";
let contra="F";

const handleFillCountry = _.debounce((ev) => {
    // only show matched events

    const node = ev.target.parentNode.getElementsByClassName('search-box')[0]
    node.style.display = 'initial'
    node.innerHTML = ''

    let inputText = ev.target.value.toLowerCase()
    console.log(`search for ${inputText}`);

    for (let country of countryList) {
        country.toLocaleLowerCase();
        if(country = inputText/*completado cadena pais*/){
        let row = document.createElement('div')
        row.innerText = country
        row.onclick = selectCountry
       
        node.appendChild(row)
        return
     };
    }



  }, 300);

//
function validateName(event) {
    const name = event.target.value
    console.log('validate name: ' + name);

    hideElementWithClassName(event.target, 'invalid-feedback');
    hideElementWithClassName(event.target, 'valid-feedback');

    if(event.target.value.length>8 && event.target.value!=""){
        nombre = "T";
        hideElementWithClassName(event.target, 'invalid-feedback');
        showElementWithClassName(event.target, 'valid-feedback')
    }
    else{
        nombre = "F";
        hideElementWithClassName(event.target, 'valid-feedback');
        showElementWithClassName(event.target, 'invalid-feedback')
    }
    

    return false
}

function validatePassword(event) {
    // password should be at least 8 of length
    // should contains at least one lower letter
    // should contains at least one capital letter
    // should contains at least one number
    // otherwise, password is invalid
    const password = event.target.value
    console.log('contraseña: ' + password);

    if(event.target.value!="" && event.target.value.length>7 /* && regex correo */){
        contra="T";
        hideElementWithClassName(event.target, 'invalid-feedback');
        showElementWithClassName(event.target, 'valid-feedback')
    }
    else{
        contra="F"
        hideElementWithClassName(event.target, 'valid-feedback');
        showElementWithClassName(event.target, 'invalid-feedback')
    }


    return false
}

function validateEmail(event) {
    const email = event.target.value
    console.log('validate email: ' + email);
    let emailCK="F";

    for (let i = 0; i < email.length; i++) {

        let a= email.length[i]

        if(a === "@" && i>0){emailCK="T"}

        i++
    }


    if(event.target.value!="" && emailCK==="T" ){
        correo = "T";
        hideElementWithClassName(event.target, 'invalid-feedback');
        showElementWithClassName(event.target, 'valid-feedback');

    }
    else{
        correo = "F";
        hideElementWithClassName(event.target, 'valid-feedback');
        showElementWithClassName(event.target, 'invalid-feedback')
    }
    
    return false
}


// general register
function register(event) {
    // check if name is fullfiled
    // check if email is fullfiled
    // check if password is fullfiled
    // check if gender is selected
    // check if checkbox with "I confirm that all data are correct" is checked

    let gender ="F";
    document.getElementById('male').onchange = changeValue;
    document.getElementById('female').onchange = changeValue;
    document.getElementById('secret').onchange = changeValue;

    function changeValue(e) {
        gender = "T";
    };
    

    if(nombre==="T" && correo==="T" && pais==="T" && contra==="T" && gender =="T" && document.getElementById('invalidCheck').checked){
        // then, send a POST to localhost:3000/register with all the data in the body as a JSON
        fetch('http://localhost:3000/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                'name': 'sample'
            })
           
        })
        console.log('Register done');
    };

    event.preventDefault();
    return false;
}

// utility functions
function showElementWithClassName(node, className) {
    node.parentNode.getElementsByClassName(className)[0].style.display = 'initial'
}
function hideElementWithClassName(node, className) {
    node.parentNode.getElementsByClassName(className)[0].style.display = 'none'
}
function selectCountry(event) {
    console.log(event);
    document.forms[0].country.value = event.target.innerText

    const node = document.getElementsByClassName('search-box')[0]
    node.style.display = 'none'
    node.innerHTML = ''
}

function init() {
    let items = document.getElementsByClassName('valid-feedback')
    for (const item of items) {
        item.style.display = 'none'
    }
    items = document.getElementsByClassName('invalid-feedback')
    for (const item of items) {
        item.style.display = 'none'
    }

    document.getElementsByClassName('search-box')[0].style.display = 'none'
}

init()