import * as z from "zod";

export const schema = z.object({
    fullName: z.string().trim().nonempty({
        error: "Please enter your full name"
    }),
    email: z.email().lowercase().nonempty({
        error: "ok"
    }),
    phone: z.e164(),
    file: z.file().min(1_024)
});