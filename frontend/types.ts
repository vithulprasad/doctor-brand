export interface User{
    id:number;
    first_name:string;
    data:object;
    last_name:string;
    email:string;
    role_id:number;
    role_type:string;
    access_token:string;
    statusCode:number;
    expires_in:number;
}