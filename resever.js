

//---------------------Data Resever-------------------//
var image = localStorage.getItem('Image')
var Title = localStorage.getItem('Title')
var Price = localStorage.getItem('Price')
var Details = localStorage.getItem('Pd')


window.addEventListener('load', () => {
    //----------TPD1--------//
    document.getElementById('Title').innerText = Title
    document.getElementById('Price').innerText = Price
    document.getElementById('Pd').innerText = Details 
    document.getElementById('Main-Image').src = image
})
