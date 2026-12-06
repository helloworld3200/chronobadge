import { Context, Hono, HonoRequest } from 'hono'

// Main file for github lifespan badge generator

const app = new Hono()

type BadgeArgs = {
  username: string
  precision: string
  color: string
  icon: string
  message: string
}

const defaultBadgeArgs: BadgeArgs = {
  username: 'DefaultUser',
  precision: 'days',
  color: '#927B8E',
  icon: 'clock',
  message: "I've been on GitHub for",
}

// Retrieve badge args from req context from both the querystring and path params; and return as formal BadgeArgs object
// Also validate it!
const parseBadgeArgs = (c: Context, usernameKey: string = 'username'): BadgeArgs => {
  const query = c.req.query()
  
  const args = {
    ...defaultBadgeArgs, ...query, 
    username: c.req.param(usernameKey)
  }
  
  // Validate the parsed args

  return args as BadgeArgs
}

app.get('/badge/user/:username', (c) => {
  const badgeArgs = parseBadgeArgs(c)

  return c.json(badgeArgs)
})

export default app
