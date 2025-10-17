import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
  Query,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer'
import * as XLSX from 'xlsx';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

//group endpoint under users in swagger ui
@ApiTags('users')
//add jwt token in swagger
@ApiBearerAuth('access-token')
@Controller('users')
//protect all routes;only requests with valid jwt
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Get()
  @Roles('admin', 'user')
  findAll(): Promise<User[]> {
    return this.userService.findAll();
  }

  //@Param('id') always gives you a string, because route parameters come from the URL, and everything in a URL is text.
  //Writing +id is a shorthand in JavaScript/TypeScript to convert a string into a number
  // @Get(':id')
  // findOne(@Param('id') id: number): Promise<User> {
  //   return this.userService.findOne(+id);
  // }

  @Get('paginate')
  @Roles('admin', 'user')

  async getPaginated(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('q') q?: string,
    @Query('sortBy') sortBy: string = 'id',
    @Query('order') order: 'ASC' | 'DESC' = 'ASC',
  ) {
    // Convert to number safely with fallback defaults
    const pageNum = Number(page) || 1;
    const pageSizeNum = Number(pageSize) || 10;

    const allowedSortFields = ['id', 'name', 'email', 'age', 'role'];
    if (!allowedSortFields.includes(sortBy)) sortBy = 'id';

    return this.userService.getPaginatedUsers(
      pageNum,
      pageSizeNum,
      q,
      sortBy as keyof User,
      order,
    );
  }

  @Get(':id')
  @Roles('admin', 'user')

  findOne(@Param('id', ParseIntPipe) id: number): Promise<User> {
    return this.userService.findOne(id);
  }
  //ParseIntPipe → Converts id from string to number automatically.

  //Partial<User> makes all fields of User optional.

  @Post()
  @Roles('admin', 'user')
  create(@Body() dto: CreateUserDto): Promise<User> {
    return this.userService.create(dto);
  }

  @Put(':id')
  @Roles('admin', 'user')

  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto): Promise<User> {
    return this.userService.update(id, dto);
  }

  @Roles('admin')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.userService.remove(id);
  }


  // ✅ Bulk upload Excel file
  @Post('upload')
  @Roles('admin')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + extname(file.originalname);
          cb(null, file.fieldname + '-' + uniqueSuffix);
        },
      }),
    }),
  )
  async uploadExcel(@UploadedFile() file: Express.Multer.File) {
    // Read Excel file
    const workbook = XLSX.readFile(file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    // Map rows to match your User entity
    const users = rows.map((row: any) => ({
      name: row.name,
      email: row.email,
      password: row.password || 'default123',
      role: row.role || 'user',
      age: Number(row.age) || 0,
    }));

    return this.userService.bulkInsert(users);
  }


}

