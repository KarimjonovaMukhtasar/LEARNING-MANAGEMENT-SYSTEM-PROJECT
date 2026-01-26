import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { UnitService } from './unit.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { ApiOperation, ApiParam, ApiSecurity } from '@nestjs/swagger';
import { FindUnitsQueryDto } from './dto/find-units-dto';
import { UserRoles } from 'src/common/decorators/roles.decorator';
import { RoleGuard } from 'src/common/guards/role.guard';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { Roles } from 'src/common/decorators/role.enum';

@Controller('unit')
export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  // @ApiSecurity('cookie-auth-key')
  // @UseGuards(AuthGuard, RoleGuard)
  // @UserRoles(Roles.STUDENT)
  @ApiOperation({ summary: '{ STUDENT }' })
  @Get('all/:courseId')
  @ApiOperation({ summary: 'Find UNITS' })
  findUnits(@Query() query: FindUnitsQueryDto) {
    return this.unitService.findUnits(query);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.STUDENT)
  @ApiOperation({ summary: '{ STUDENT } Find UNITS BELONGING TO THE  STUDENT' })
  @Get('mine-all/:courseId')
  findStudentsUnits(@Query() query: FindUnitsQueryDto, @Req() req: Request) {
    return this.unitService.findStudentsUnits(query, req);
  }


  
  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.STUDENT)
  @ApiOperation({ summary: '{ STUDENT }' })
  @Get('detail/:id')
  @ApiOperation({ summary: 'Find ONE UNIT' })
  @ApiParam({
      name: 'id',   
      type: String,   
      description: 'UNIT ID',
      required: true       
    })
  findOneUnit(@Param('id') id: string, @Req() req: Request) {
    return this.unitService.findOneUnit(id, req);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN, MENTOR }' })
  @Post('create')
  @ApiOperation({ summary: 'CREATE A NEW UNIT' })
  createUnit(@Body() payload: CreateUnitDto) {
    return this.unitService.createUnit(payload);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN, MENTOR }' })
  @Post('update')
  @ApiOperation({ summary: 'UPDATE THE UNIT' })
   @ApiParam({

    
      name: 'id',   
      type: String,   
      description: 'UNIT ID',
      required: true       
    })
  updateUnit(@Param('id') id: string, @Body() payload: UpdateUnitDto) {
    return this.unitService.updateUnit(id, payload);
  }


  
  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN, MENTOR }' })
  @Post('update')
  @ApiOperation({ summary: 'DELETE THE UNIT' })
   @ApiParam({
      name: 'id',   
      type: String,   
      description: 'UNIT ID',
      required: true       
    })
  deleteUnit(@Param('id') id: string) {
    return this.unitService.deleteUnit(id);
  }

}
