const config = require('../knexfile.js')
const knex = require('knex')(config)


knex.migrate.latest([config]) //nem sempre isso é interessante
module.exports = knex