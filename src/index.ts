import { zValidator } from '@hono/zod-validator'
import { Hono } from 'hono'
import * as z from 'zod'
import { BADGE_ARGS_SCHEMA } from './schema'

// Main file for github lifespan badge generator

const app = new Hono()

app.get(
  '/badge/user/:username',
  zValidator('param', z.object({ username: BADGE_ARGS_SCHEMA.username })),
  zValidator('query', BADGE_ARGS_SCHEMA.opts),
  (c) => {
    const { username } = c.req.valid('param')
    const opts = c.req.valid('query')

    return c.json({ username, opts })
  }
)

export default app
