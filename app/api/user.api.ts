import axios from "axios";
import { LoginUser, User } from "../types/user.type";

/**
 * Funciones relacionadas con el Login y Registro de usuarios
 * @author Iker
 */

export async function loginUser(data: LoginUser) {
    try {
        const { data: user } = await axios.post(
            '/backend/auth/login',
            data
        );
        return user;
    } catch (e) {
        throw new Error(
            e instanceof Error ? e.message : "Error al loguear el usuario"
        );
    }
}