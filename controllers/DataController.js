const { search } = require('../engine/SearchEngine')



const getData = async (req, res) => {
  try {
    const data = await search(req.query)

    res.json({
      success: true,
      data
    
    })

    // console.log(req.query)

  } catch (err) {
    console.error(err)

    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

module.exports = { getData }