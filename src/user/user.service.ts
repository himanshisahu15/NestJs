import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
 
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) { }

  //  findAll(): Promise<User[]> {
  //   throw new Error('Method not implemented.');
  // }
  async findAll(): Promise<User[]> {
    return this.userRepo.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) throw new NotFoundException(`User with ID ${id} not found`);
    return user;
  }

  async create(data: Partial<User>): Promise<User> {
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }

  async update(id: number, data: Partial<User>): Promise<User> {
    await this.userRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.userRepo.delete(id);
  }
  async findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  async bulkInsert(users: Partial<User>[]) {
    await this.userRepo.insert(users);
    return { message: `${users.length} user inserted sucessfully` };
  }
  async getPaginatedUsers(
    page = 1,
    pageSize = 10,
    q?: string,
    sortBy: keyof User = 'id',
    order: 'ASC' | 'DESC' = 'ASC',
  ) {
    const skip = (page - 1) * pageSize;

    let where = {};
    if (q) {
      where = [
        { name: Like(`%${q}%`) },
        { email: Like(`%${q}%`) },
        { role: Like(`%${q}%`) },
      ];
    }

    const [users, total] = await this.userRepo.findAndCount({
      where,
      order: { [sortBy]: order },
      skip,
      take: pageSize,
    });

    return {
      data: users,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }
}