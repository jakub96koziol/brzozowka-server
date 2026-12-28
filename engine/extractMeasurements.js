module.exports = function extractMeasurements(doc, cfg) {

  const time = new Date(doc[cfg.timeField])

  // MODEL: RainTankData
  if (doc.measurements) {

    return doc.measurements
      .filter(m => m.type === cfg.measurementType)
      .map(m => ({
        time,
        value: m.value,
      }))
  }

  // MODEL: ModuleData
  if (doc.sensors) {

    const points = []

    for (const s of doc.sensors) {

      if (cfg.sensorDescription && s.sensorDescription !== cfg.sensorDescription) continue

      for (const m of s.measurements) {

        if (m.type !== cfg.measurementType) continue

        points.push({
          time,
          value: m.value,
        })
      }
    }
    
    return points
  }

  return []
}
