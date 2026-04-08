import Fastify from 'fastify'

export const buildApp = () => {
  const app = Fastify({ logger: true })

  app.register(async (instance) => {
    instance.get('/health', async () => ({ status: 'ok' }))
  })

  app.register(async (instance) => {
    instance.get('/health', async () => ({ status: 'ok' }))
  }, { prefix: '/api/v1' })

  return app
}
