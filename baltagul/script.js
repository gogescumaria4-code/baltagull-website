var map = L.map('map').setView([47.2,25.8],8);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{maxZoom:19}
).addTo(map);


// ICONITE TEMATICE

var satIcon = L.icon({

iconUrl:"https://cdn-icons-png.flaticon.com/512/619/619153.png",
iconSize:[40,40]

})

var munteIcon = L.icon({

iconUrl:"https://cdn-icons-png.flaticon.com/512/2909/2909760.png",
iconSize:[40,40]

})

var hanIcon = L.icon({

iconUrl:"https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
iconSize:[40,40]

})

var craniuIcon = L.icon({

iconUrl:"https://cdn-icons-png.flaticon.com/512/833/833472.png",
iconSize:[40,40]

})

var bisericaIcon = L.icon({

iconUrl:"https://cdn-icons-png.flaticon.com/512/3176/3176363.png",
iconSize:[40,40]

})


// TRASEUL

var traseu = [

[46.93,26.27],
[47.05,26.20],
[47.15,25.85],
[47.30,25.35],
[47.35,25.36],
[47.32,26.02],
[47.25,26.00],
[47.22,25.98],
[47.15,25.85],
[47.14,25.80],
[47.30,25.40],
[47.20,25.85],
[47.48,25.90]

]

L.polyline(traseu,{
color:"red",
weight:5
}).addTo(map)



// MAGURA TARCĂULUI

L.marker([46.93,26.27],{icon:satIcon})
.addTo(map)
.bindPopup(`

<b>Satul Vitoriei – Măgura Tarcăului</b>

<br>Plecarea Vitoriei Lipan în căutarea lui Nechifor.

<br>

<img class="popup-img"
src="images/sat_victoriei.jpg">

`)


// VALEA BISTRIȚEI

L.marker([47.05,26.20],{icon:munteIcon})
.addTo(map)
.bindPopup(`

<b>Valea Bistriței</b>

<br>Drumul parcurs de Vitoria prin munți.

<br>

<img class="popup-img"
src="images/valea_bistritei.jpg">

`)


// VATRA DORNEI

L.marker([47.35,25.36],{icon:hanIcon})
.addTo(map)
.bindPopup(`

<b>Vatra Dornei</b>

<br>Orașul unde se vând oile și unde Vitoria caută informații.

<br>

<img class="popup-img"
src="images/han_dorna.jpg">

`)


// SABASA

L.marker([47.22,25.98],{icon:satIcon})
.addTo(map)
.bindPopup(`

<b>Satul Sabasa</b>

<br>

<img class="popup-img"
src="images/sabasa.jpg">

`)


// CRÂȘMA

L.marker([47.48,25.91],{icon:hanIcon})
.addTo(map)
.bindPopup(`

<b>Crâșma lui Iorgu Vasiliu</b>

<br>Locul unde Vitoria află informații despre Nechifor.

`)


// CRUCEA TALENILOR

L.marker([47.14,25.80],{icon:bisericaIcon})
.addTo(map)
.bindPopup(`

<b>Crucea Talienilor</b>

<br>Vârful muntelui Stânișoara.

`)


// LOCUL CRIMEI

L.marker([47.30,25.88],{icon:craniuIcon})
.addTo(map)
.bindPopup(`

<b>Locul unde a fost găsit Nechifor Lipan</b>

<br>

<img class="popup-img"
src="images/nechifor.jpg">

`)