import 'normalize.css'
import './style.css'
import bambuk from '../src/bambuk.png'
import coperite from '../src/coperite.png'
import map from './map.png'
import plus from './plus.png'
import minus from './minus.png'
import point from './point.png'
import eagles1 from './eagles1.png'
import eagles2 from './eagles2.png'
import alligators from './alligators.png'
import gorillas from './gorillas.png'
import pandas2 from './pandas2.png'
import pandas1 from './pandas1.png'

document.querySelector(".map").style.backgroundImage = `url("${map}")`
document.querySelector(".plus").style.backgroundImage = `url("${plus}")`
document.querySelector(".minus").style.backgroundImage = `url("${minus}")`
document.getElementsByClassName('bambuk')[0].src = bambuk
document.getElementsByClassName('bambuk')[1].src = bambuk
document.querySelector('.coperite').style.backgroundImage = `url("${coperite}")`
document.querySelector('.eagles1').style.backgroundImage = `url("${eagles1}")`
document.querySelector('.eagles2').style.backgroundImage = `url("${eagles2}")`
document.querySelector('.alligators').style.backgroundImage = `url("${alligators}")`
document.querySelector('.gorillas').style.backgroundImage = `url("${gorillas}")`
document.querySelector('.pandas2').style.backgroundImage = `url("${pandas2}")`
document.querySelector('.pandas1').style.backgroundImage = `url("${pandas1}")`
let points = document.querySelectorAll('.point')

for(let p of points){
    p.style.backgroundImage = `url("${point}")`;
}