/**
 * User interface
 * @author Iker
 */
export interface User {
    username: string,
    email: string,
    password: string,
    repeatPassword: string
};

export interface LoginUser {
    email: string,
    password: string
};