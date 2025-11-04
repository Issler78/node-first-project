// import { createServer } from 'node:http' // import functions for web

// const server = createServer((request, response) => {
//     response.write('Oi issler')

//     return response.end()
// })

// server.listen(8000)

import { fastify } from 'fastify'
import { DatabaseMemory } from './database-memory.js'
import { DatabasePostgres } from './database-postgres.js'

const server = fastify()
// const database = new DatabaseMemory()
const database = new DatabasePostgres()

// routes

// route to create a video
server.post('/videos', async (request, response) => {
    const { title, description, duration } = request.body

    await database.create({
        title: title,
        description: description,
        duration: duration
    }) // add a new video

    return response.status(201).send()
})

// route to list videos
server.get('/videos', async (request) => {
    const search = request.query.search
    const videos = await database.list(search)

    return videos
})

// route to update a video
server.put('/videos/:id', async (request, response) => {
    const id = request.params.id
    const { title, description, duration } = request.body

    await database.update(id, {
        title: title,
        description: description,
        duration: duration
    })

    return response.status(204).send()
})

// route to delete a video
server.delete('/videos/:id', async (request, response) => {
    const id = request.params.id

    await database.delete(id)

    return response.status(204).send()
})

// listen routes
server.listen({
    host: '0.0.0.0',
    port: process.env.PORT ?? 8000
})