import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../../prisma/prisma.service';




@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}


// 🔹 Users list = Admins + Employees (linked)
async getUsersList() {
 const users = await this.prisma.users.findMany({
  select: {
    id: true,
    email: true,
    role: true,
    employees: {
      select: {
        ID: true,
        FullName: true,
        Position: true,
        Branch: true,
        Department: true,
        Division: true,
      },
    },
  },
});


 const pendingEmployees = await this.prisma.employees.findMany({
  where: {
    users: {
      is: null,
    },
  },
  select: {
    ID: true,
    FullName: true,
  },
});


  return {
    users,
    pendingEmployees,
  };

}

async activateEmployee(
  employeeId: number,
  dto: CreateUserDto,
) {
  const employee = await this.prisma.employees.findUnique({
    where: { ID: employeeId },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  return this.prisma.users.create({
    data: {
      email: dto.email,
      password: dto.password, // hash later
      role: "EMPLOYEE",
      employeeId: employee.ID,
    },
  });
}







  async create(createUserDto: CreateUserDto) {
    return this.prisma.users.create({
      data: createUserDto,
    });
  }

  async findAll() {
    return this.prisma.users.findMany({
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
  }

  async findOneById(id: number) {
    return this.prisma.users.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return this.prisma.users.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async remove(id: number) {
    return this.prisma.users.delete({
      where: { id },
    });
  }

  async findOneByNameOrEmail(identifier: string) {
    return this.prisma.users.findFirst({
      where: {
        OR: [{ name: identifier }, { email: identifier }],
      },
    });
  }
}




  