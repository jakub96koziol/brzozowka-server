const extractMeasurements = require('./extractMeasurements')
const ss = require("simple-statistics");


// pierwszy zapis w bazie do wykresu
const minTime = async (Model, cfg) => {

  const doc = await Model.findOne().sort({ [cfg.timeField]: 1 })

  if (!doc) return []

  return extractMeasurements(doc, cfg)

}

// ostatni zapis
const last = async (Model, cfg) => {

  const doc = await Model.findOne().sort({ [cfg.timeField]: -1 })

  if (!doc) return []

  return extractMeasurements(doc, cfg)
}


// dane z ostatnich X godzin
const hours = async (Model, cfg, mode) => {

  const hoursBack = mode.value

  const end = new Date()
  const start = new Date(end.getTime() - hoursBack * 60 * 60 * 1000)


  const docs = await Model.find({
    [cfg.timeField]: { $gte: start, $lte: end }
  }).sort({ [cfg.timeField]: 1 })

  

  return docs.flatMap(doc => extractMeasurements(doc, cfg))
}

// dane starsze niż podane godziny
const older_hours = async (Model, cfg, mode) => {

  const hoursBack = mode.value

  const now = new Date()
  const start = new Date(now.getTime() - hoursBack * 60 * 60 * 1000)

  const docs = await Model.find({
    [cfg.timeField]: { $lt: start }
  }).sort({ [cfg.timeField]: 1 })

  return docs.flatMap(doc => extractMeasurements(doc, cfg))
}

// dane z zakresu czasu
const range = async (Model, cfg, mode) => {


  const start1 = mode.range.start;
  const end1 = mode.range.end;

  
  const docs = await Model.find({
    [cfg.timeField]: { $gt: start1, $lte: end1 }
  }).sort({ [cfg.timeField]: 1 })


  return docs.flatMap(doc => extractMeasurements(doc, cfg))
}


// minimum z wybranego dnia
const min = async (Model, cfg, mode) => {

  const start = new Date()
  const end = new Date()
  start.setHours(0, 0, 0, 0)

  const docs = await Model.find({
    [cfg.timeField]: { $gte: start, $lte: end }
  })

  const points = docs.flatMap(d => extractMeasurements(d, cfg))

  if (!points.length) return []

  const minPoint = points.reduce((a, b) => a.value < b.value ? a : b);
  
return [
    minPoint
  ]


}


// maksimum z dnia
const max = async (Model, cfg, mode) => {

  const start = new Date()
  const end = new Date()
  start.setHours(0, 0, 0, 0)


  const docs = await Model.find({
    [cfg.timeField]: { $gte: start, $lte: end }
  })

  const points = docs.flatMap(d => extractMeasurements(d, cfg))

  if (!points.length) return []

  const maxPoint = points.reduce((a, b) => a.value > b.value ? a : b)

  return [
    maxPoint
  ]

}


const lastHourTrend = async (Model, cfg) => {

  const now = new Date()
  const hourAgo = new Date(now.getTime() - 60 * 60 * 1000)

  const docs = await Model.find(
    {
      [cfg.timeField]: { $gte: hourAgo }
    }
  ).sort({ [cfg.timeField]: 1 })


  if (!docs.length) return []


  // WYCIĄGAMY PUNKTY DLA WSKAZANEGO CZUJNIKA
  const points = docs.flatMap(doc => {
    const extracted = extractMeasurements(doc, cfg)

    return extracted.map(p => ({
      x: p.time.getTime(), // czas w ms
      y: p.value
    }))
  })

  if (points.length < 2) return []

  const t0 = points[0].x

  const dataForRegression = points.map(p => [
    (p.x - t0) / 60000, // minuty od początku
    p.y
  ])


  const regression = ss.linearRegression(dataForRegression)//wyliczanie regresji liniowej dla danych pomiarowych z ostatniej godziny

  const slopePerHour = +(regression.m * 60).toFixed(2) // mnożone przez 60 aby wyliczyć przyrost lub spadek w stopniach C na godzinę i zaokraglone do 2 miejsca po przecinku


  return [{
    slope: slopePerHour,
  }]
}


module.exports = {
  minTime,
  last,
  hours,
  older_hours,
  range,
  min,
  max,
  lastHourTrend
}
