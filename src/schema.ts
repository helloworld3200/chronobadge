// Various schema for how param, db data, etc is structured throughout the project

import * as z from 'zod'

export const BADGE_OPTS_DEFAULTS = {
    precision: "days" as const,
    color: "#927B8E",
    icon: "clock",
    message: "I've been on GitHub for",
}

const USERNAME_SHAPE_REGEX = /^[a-zA-Z0-9-]+$/;
const COLOR_SHAPE_REGEX = /^#[0-9a-f]{6}$/i;

export const BADGE_ARGS_SCHEMA = {
    // For param directly in URL path
    username: 
        z.string()
        .min(1, "Username must be at least 1 character long")
        .max(39, "Username must be at most 39 characters long")
        .regex(
            USERNAME_SHAPE_REGEX,
            "Only alphanumeric characters and hyphens are allowed"
        ),
    // For the querystring
    opts: z.object({
        // can be "days", "months", or "years"
        precision: 
            z.enum(["days", "months", "years"])
            .default(BADGE_OPTS_DEFAULTS.precision),
        // CSS hex color code, e.g. #927B8E
        color: 
            z.string()
            .regex(
                COLOR_SHAPE_REGEX,
                "Expected a hex colour in #RRGGBB format"
            )
            .default(BADGE_OPTS_DEFAULTS.color)
            .transform((val) => val.toUpperCase()),
        
        // TODO: validate that this is a valid icon ID
        // (do this after we've decided which icon sets to use e.g. lucide is probably whatll happen)
        icon: 
            z.string()
            .min(1, "Icon ID must be at least 1 character long")
            .max(50, "Icon ID must be at most 50 characters long")
            .default(BADGE_OPTS_DEFAULTS.icon)
            .transform((val) => val.toLowerCase()),
        // 50 is dubious - maybe change later if it seems too long
        message: 
            z.string()
            .min(1, "Message must be at least 1 character long")
            .max(50, "Message must be at most 50 characters long")
            .default(BADGE_OPTS_DEFAULTS.message)
    })
}

export type BadgeArgs = {
    username: z.infer<typeof BADGE_ARGS_SCHEMA.username>
} & z.infer<typeof BADGE_ARGS_SCHEMA.opts>
