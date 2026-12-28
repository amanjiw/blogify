import {
  BadRequestException,
  ConflictException,
  Injectable,
} from "@nestjs/common";
import { Repository } from "typeorm";
import { UserEntity } from "../user/entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dto/userCore.dto.js";
import { UpdateUserDto } from "../user/dto/update-user.dto.js";

@Injectable()
export class UserCoreService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { email, username } = createUserDto;

    const userExistsByUsername = await this.checkUserExistsByUsername(username);
    const userExistsByEmail = await this.checkUserExistsByEmail(email);

    if (userExistsByUsername)
      throw new ConflictException("User with this Username  Already exists.");
    if (userExistsByEmail)
      throw new ConflictException("User with this Email  Already exists.");

    try {
      let newUser = this.userRepository.create({ email, username });
      newUser = await this.userRepository.save(newUser);

      return {
        message: "OK",
        data: newUser,
      };
    } catch (error) {
      throw error;
    }
  }

  // CHECK USER BY USERNAME
  checkUserExistsByUsername = async (username: string) => {
    const user = await this.userRepository.findOneBy({ username });

    return user;
  };

  // CHECK USER BY EMAIL
  checkUserExistsByEmail = async (email: string) => {
    const user = await this.userRepository.findOneBy({ email });

    // if (!user) throw new BadRequestException("User with this email not exists");

    return user;
  };

  // CHECK USER BY ID
  checkUserExistsById = async (id: number) => {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) throw new BadRequestException("User with this ID not exists");

    return user;
  };

  // CHECK OWNERSHIP
  checkOwnership = async (id: number, loggedInUser: UserEntity) => {
    const user = await this.checkUserExistsById(id);

    if (user.id !== loggedInUser.id)
      throw new BadRequestException("Access denied");
  };

  async findAll(skip: number = 0, take: number = 10) {
    const [userList, totalItems] = await this.userRepository.findAndCount({
      skip,
      take,
    });

    return {
      userList,
      totalItems,
    };
  }

  update = async (id: number, data: UpdateUserDto) => {
    await this.userRepository.update({ id }, data);
    return this.checkUserExistsById(id);
  };
}
