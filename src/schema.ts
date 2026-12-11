// Various schema for how param, db data, etc is structured throughout the project

import * as z from 'zod'

// NOT FINISHED YET! this is obviously wrong, will update soon
export const BADGE_ARGS_SCHEMA = {
    username: z.string().min(1, { message: 'Username is required' }),
    query: z.object({
        precision: z.string().optional(),
        color: z.string().optional(),
        icon: z.string().optional(),
        message: z.string().optional(),
    })
}
