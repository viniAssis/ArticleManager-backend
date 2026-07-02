const admin = require('./admin')

module.exports = app => {


    /**
     * @swagger
     * /signup:
     *   post:
     *     summary: Realiza a inscrição no sistema
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                  type: string
     *                  example: Vinicius Assis
     *               email:
     *                  type: string
     *                  example: teste@teste.com
     *               password:
     *                  type: string
     *                  example: 123456
     *               confirmPassword:
     *                  type: string
     *                  example: 123456
     *     responses:
     *       200:
     *         description: Usuário cadastrado
     */
    app.post('/signup', app.api.user.save)
    
    /**
     * @swagger
     * /signin:
     *   post:
     *     summary: Realiza login do usuário
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               email:
     *                 type: string
     *                 example: teste@teste.com
     *               password:
     *                 type: string
     *                 example: 123456
     *     responses:
     *       200:
     *         description: Login realizado com sucesso
     */
    app.post('/signin', app.api.auth.signin)

    /**
     * @swagger
     * /validateToken:
     *   post:
     *     summary: Valida um token JWT
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               token:
     *                 type: string
     *     responses:
     *       200:
     *         description: "true"
     *       401:
     *         description: "false"
     */
    app.post('/validateToken', app.api.auth.validateToken)
    

    /**
     * @swagger
     * /users:
     * 
     *   get:
     *     summary: Lista todos os usuários
     *     tags: [Users]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de usuários
     *       401:
     *          description: Unauthorized
     *
     *   post:
     *     summary: Cria um usuário
     *     tags: [Users]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               email:
     *                 type: string
     *               password:
     *                 type: string
     *               confirmPassword:
     *                  type: string
     *               admin:
     *                 type: boolean
     *     responses:
     *       200:
     *         description: Usuário criado
     */
    app.route('/users')
        .all(app.config.passport.authenticate())
        .post(admin(app.api.user.save)) //com consign
        .get(admin(app.api.user.get))
    
    
    /**
     * @swagger
     * /users/{id}:
     *   get:
     *     summary: Busca usuário por ID
     *     tags: [Users]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Usuário encontrado
     *
     *   put:
     *     summary: Atualiza um usuário
     *     tags: [Users]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Usuário atualizado
     *
     *   delete:
     *     summary: Remove um usuário
     *     tags: [Users]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       204:
     *         description: Usuário removido
     */
    app.route('/users/:id')
        .all(app.config.passport.authenticate())
        .put(admin(app.api.user.save))
        .get(admin(app.api.user.getById))
        .delete(admin(app.api.user.remove))
    

    /**
     * @swagger
     * /categories:
     *   get:
     *     summary: Lista categorias
     *     tags: [Categories]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de categorias
     *
     *   post:
     *     summary: Cria categoria
     *     tags: [Categories]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Categoria criada
     */
    app.route('/categories')
        .all(app.config.passport.authenticate())
        .get(admin(app.api.category.get))
        .post(admin(app.api.category.save))

    
    //Cuidado com order! Tem que vir antes de /categories/:id

    /**
     * @swagger
     * /categories/tree:
     *   get:
     *     summary: Retorna árvore hierárquica de categorias
     *     tags: [Categories]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Árvore de categorias
     */
    app.route('/categories/tree')
        .all(app.config.passport.authenticate())
        .get(app.api.category.getTree)
    
    /**
     * @swagger
     * /categories/{id}:
     *   get:
     *     summary: Busca categoria por ID
     *     tags: [Categories]
     *     security:
     *       - bearerAuth: []
     *
     *   put:
     *     summary: Atualiza categoria
     *     tags: [Categories]
     *     security:
     *       - bearerAuth: []
     *
     *   delete:
     *     summary: Remove categoria
     *     tags: [Categories]
     *     security:
     *       - bearerAuth: []
     */
    app.route('/categories/:id')
        .all(app.config.passport.authenticate())
        .get(app.api.category.getById)
        .put(admin(app.api.category.save))
        .delete(admin(app.api.category.remove))
    
    
    /**
     * @swagger
     * /articles:
     *   get:
     *     summary: Lista artigos
     *     tags: [Articles]
     *     security:
     *       - bearerAuth: []
     *
     *   post:
     *     summary: Cria artigo
     *     tags: [Articles]
     *     security:
     *       - bearerAuth: []
     */
    app.route('/articles')
        .all(app.config.passport.authenticate())
        .get(admin(app.api.article.get))
        .post(admin(app.api.article.save))
    
    
    /**
     * @swagger
     * /articles/{id}:
     *   get:
     *     summary: Busca artigo por ID
     *     tags: [Articles]
     *     security:
     *       - bearerAuth: []
     *
     *   put:
     *     summary: Atualiza artigo
     *     tags: [Articles]
     *     security:
     *       - bearerAuth: []
     *
     *   delete:
     *     summary: Remove artigo
     *     tags: [Articles]
     *     security:
     *       - bearerAuth: []
     */
    app.route('/articles/:id')
        .all(app.config.passport.authenticate())
        .get(app.api.article.getById)
        .put(admin(app.api.article.save))
        .delete(admin(app.api.article.remove))
    
    /**
     * @swagger
     * /categories/{id}/articles:
     *   get:
     *     summary: Lista artigos de uma categoria
     *     tags: [Articles]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Lista de artigos da categoria
     */
    app.route('/categories/:id/articles')
        .all(app.config.passport.authenticate())
        .get(app.api.article.getByCategory)
    
    /**
     * @swagger
     * /stats:
     *   get:
     *     summary: Retorna estatísticas do sistema
     *     tags: [Stats]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Estatísticas retornadas com sucesso
     */
    app.route('/stats')
        .all(app.config.passport.authenticate())
        .get(app.api.stat.get)

}