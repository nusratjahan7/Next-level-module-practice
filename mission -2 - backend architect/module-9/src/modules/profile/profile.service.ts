import { pool } from "../../db";

const createProfileIntodB = async (payload: any) => {
    const { user_id, bio, adress, phone, gender } = payload;

    const user = await pool.query(
        `
        SELECT * FROM public.users
        WHERE id = $1
    `,
        [user_id],
    );

    if (user.rowCount === 0) {
        throw new Error("User not exist in the database!");
    }

    const result = await pool.query(
        `
        INSERT INTO public.profile (user_id, bio, adress, phone, gender)
        VALUES ($1, $2, $3, $4, $5) RETURNING *
        `,
        [user_id, bio, adress, phone, gender],
    );

    return result;
};

export const profileService = {
    createProfileIntodB,
};
