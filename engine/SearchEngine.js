const sensors = require('../config/sensorsConfig')
const strategies = require('./strategies')
const models = require('../model/ModelIndex')

function parseModes(modesString = "") {

  return modesString.split(",").map(m => {

    const [type, value] = m.split(":");


    if (type === "hours")
      return { type, value: Number(value) }

    if (type === "older_hours")
      return { type, value: Number(value) }

    if (type === "range") {
      let num = null;

      const [start, end] = value.split("|").map(t => {

        num = parseInt(t);
        return new Date(num).toISOString();

      })

      return { type, range: { start, end } }
    }

    if (type === "min" || type === "max")
      return { type, date: value }

    return { type }
  })
}


const search = async (query) => {

  const requestedSensors = query.sensors
    ? query.sensors.split(",")
    : Object.keys(sensors);

  const modes = query.modes
    ? parseModes(query.modes)
    : [{ type: "last" }]



  const response = {}


  for (const sensorName of requestedSensors) {

    const cfg = sensors[sensorName]
    if (!cfg) continue

    const Model = models[cfg.model]
    if (!Model) throw new Error(`Brak modelu: ${cfg.model}`)



    response[sensorName] = {}


    for (const mode of modes) {

      const strategy = strategies[mode.type]
      if (!strategy) continue

      const series = await strategy(
        Model,
        { ...cfg, name: sensorName },
        mode
      )

      const key = Object.values(mode)
        .filter(v => v !== undefined && v !== null && v !== "" && typeof(v) !=="object")
        .join("_")

      response[sensorName][key] = series

      console.log(sensorName + " " + key)
     
    }
  }

  return response
}

module.exports = { search }