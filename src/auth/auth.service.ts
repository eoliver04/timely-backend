import { Injectable,UnauthorizedException } from '@nestjs/common';
import { supabase } from 'src/config/supabase.cliente';

@Injectable()
export class AuthService {
    async register(email:string,password:string){
        const {data,error}=await supabase.auth.signUp({email,password})
        if(error){
            throw new UnauthorizedException(error.message);
        }
        return data;
    }

    async login(email:string,password:string){
        const{data,error}=await supabase.auth.signInWithPassword({email,password});
        if(error){
            throw new UnauthorizedException(error.message);
        }
        return data;
    }
}
