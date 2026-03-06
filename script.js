var map = L.map('map').setView([40.542, 72.500], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:19
}).addTo(map);

var lorDoctors = [
{
name:"Buloqboshi LOR klinika",
lat:40.542,
lng:72.500,
queue:5
}
];

var tishDoctors = [
{
name:"Buloqboshi Tish klinika",
lat:40.545,
lng:72.505,
queue:3
}
];

function showDoctors(type){

if(type=="lor"){

lorDoctors.forEach(function(d){

var marker = L.marker([d.lat,d.lng]).addTo(map);

marker.bindPopup(
"<b>"+d.name+"</b><br>"+
"Navbat: "+d.queue+"<br>"+
"<button onclick='alert(\"Navbatga yozildingiz\")'>Online navbat</button>"
);

});

}

if(type=="tish"){

tishDoctors.forEach(function(d){

var marker = L.marker([d.lat,d.lng]).addTo(map);

marker.bindPopup(
"<b>"+d.name+"</b><br>"+
"Navbat: "+d.queue+"<br>"+
"<button onclick='alert(\"Navbatga yozildingiz\")'>Online navbat</button>"
);

});

}

}