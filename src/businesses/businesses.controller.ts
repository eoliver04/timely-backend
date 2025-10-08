import { Body, Controller, Post, Req, UseGuards,UnauthorizedException, Get, Param } from '@nestjs/common';
import { BusinessesService } from './businesses.service';
import { BusinessesGuard } from './businesses.guard';
import { CreateBusinessDTO } from './dto/businesses.dto';

@Controller('businesses')
export class BusinessesController {
  constructor(private readonly businessesService: BusinessesService) {}

  //crear un negocio
    @UseGuards(BusinessesGuard)
    @Post()
    async createBusines(@Req()req,@Body() createBusiness:CreateBusinessDTO ){
      const ownerId=req.user.id;
      if(req.user.role!=='admin'){
        throw new UnauthorizedException('Only admins can create a business');
      }
      return this.businessesService.createBusiness(createBusiness,ownerId);
    }
    //retorna una lista con todos los negocios
    @UseGuards(BusinessesGuard)
    @Get()
    async getAllBusinesses(){
      return this.businessesService.getAllBusinesses();
    }
    //retorna un negocio por un id
    @UseGuards(BusinessesGuard)
    @Get(':id')
    async getBussinesByid(@Param('id') id: string){
      return this.businessesService.getBussinesById(id);
    }
    
}
