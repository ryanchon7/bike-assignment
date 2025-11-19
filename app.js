// 1. create the map
var mapContainer = document.getElementById("map");

var mapOption = {
  center: new kakao.maps.LatLng(37.5665, 126.978), // Seoul City Hall
  level: 5,
};

var map = new kakao.maps.Map(mapContainer, mapOption);

// 2. API key and URL
var API_KEY = "4a417358647279613630616a527247";
var API_URL =
  "http://openapi.seoul.go.kr:8088/" + API_KEY + "/json/bikeList/1/1000/";

// 3. get bike data with fetch (Promise-based API)
function loadBikeData() {
  return fetch(API_URL)
    .then(function (response) {
      return response.json(); // JSON → JavaScript object
    })
    .then(function (data) {
      // array of stations
      return data.rentBikeStatus.row;
    })
    .catch(function (error) {
      console.log("error loading data:", error);
      return []; // return empty array if something goes wrong
    });
}

// 4. make markers and info windows
function addMarkers(stations) {
  // basic for loop
  for (let i = 0; i < stations.length; i++) {
    let station = stations[i];

    // convert to numbers
    let lat = Number(station.stationLatitude);
    let lng = Number(station.stationLongitude);

    if (isNaN(lat) || isNaN(lng)) {
      continue; // skip if data is bad
    }

    let position = new kakao.maps.LatLng(lat, lng);

    // marker
    let marker = new kakao.maps.Marker({
      position: position,
      map: map,
    });

    // info window content (simple HTML string)
    let content =
      '<div style="padding:5px;font-size:12px;">' +
      station.stationName +
      "<br>Available bikes: " +
      station.parkingBikeTotCnt +
      "</div>";

    let infoWindow = new kakao.maps.InfoWindow({
      content: content,
    });

    // event: when marker is clicked, open info window
    kakao.maps.event.addListener(marker, "click", function () {
      infoWindow.open(map, marker);
    });
  }
}

// 5. program start
loadBikeData().then(function (stations) {
  addMarkers(stations);
});
