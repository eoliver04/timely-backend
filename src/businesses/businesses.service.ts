import { Injectable } from '@nestjs/common';
import { supabase } from 'src/config/supabase.cliente';
import { CreateBusinessDTO } from './dto/businesses.dto';

@Injectable()
export class BusinessesService {
  //crear un negocio

  async createBusiness(businessesData: CreateBusinessDTO, ownerId: string) {
    const { data, error } = await supabase
      .from('Businesses')
      .insert({
        ...businessesData,
        owner_id: ownerId,
      })
      .select('*')
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
  //retirnar la lista de nogocios
  async getAllBusinesses(){
    const {data,error}=await supabase 
      .from('Businesses')
      .select('*')

      if(error){
        throw new Error(error.message);
      }
      return data;
  }
  //retorna un nnegocio por un id 
  async getBussinesById(id:string){
    const{data,error}=await supabase
      .from('Businesses')
      .select('*')
      .eq('id', id)
      .single();

    if(error){
      throw new Error(error.message);
    }
    return data;
  }
}
