// models/sensors.js
// Estado de los sensores almacenado en memoria

let sensorData = {
  temperatura: 21.5,
  humedadAmbiente: 56,
  humedadSuelo: 38,
};

function getSensorData() {
  return sensorData;
}

function updateSensorData({ temperatura, humedadAmbiente, humedadSuelo }) {
  sensorData = { temperatura, humedadAmbiente, humedadSuelo };
}

module.exports = {
  getSensorData,
  updateSensorData,
};