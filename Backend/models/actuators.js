// models/actuators.js
// Estados ON/OFF de los actuadores

let actuatorsState = {
  riego: false,
  ventilacion: false,
  luz: false,
};

function getActuatorsState() {
  return actuatorsState;
}

function toggleActuator(device) {
  if (!(device in actuatorsState)) {
    throw new Error("Actuador inválido");
  }

  actuatorsState[device] = !actuatorsState[device];
  return actuatorsState[device];
}

module.exports = {
  getActuatorsState,
  toggleActuator,
};