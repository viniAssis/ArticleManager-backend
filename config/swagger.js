const swaggerUi = require('swagger-ui-express')
const swaggerJsdoc = require('swagger-jsdoc')

module.exports = app => {

    const options = {
        definition: {
            openapi:'3.0.0',
            info: {
                title: 'ArticleManager API',
                version: '1.0.0',
                description: 'API RESTful para gerenciamento de matérias, categorias e usuários'
            },
            servers: [
                {
                    url: 'http://localhost:3000'
                }
            ],
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT'
                    }
                }
            },

            security: [
                {
                    bearerAuth: []
                }
            ]
            },
        apis: ['./config/routes.js']
    }

    const specs = swaggerJsdoc(options)

    app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs))
}