import {
  BadRequestException,
  ConflictException,
  Injectable,
} from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "./entities/user.entity.js";
import { Repository } from "typeorm";
import { OtpService } from "../otp/otp.service.js";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    private readonly otpService: OtpService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { email, otp, username } = createUserDto;

    const userExistsByUsername = await this.checkUserExistsByUsername(username);
    const userExistsByEmail = await this.checkUserExistsByEmail(email);

    if (userExistsByUsername)
      throw new ConflictException("User with this Username  Already exists.");
    if (userExistsByEmail)
      throw new ConflictException("User with this Email  Already exists.");

    await this.otpService.verifyOtp({ email, code: otp });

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

  async findAll() {
    const userList = await this.userRepository.find();

    return {
      data: userList,
    };
  }

  async findOne(id: number) {
    const user = await this.checkUserExistsById(id);

    if (!user)
      throw new BadRequestException("User with this ID is not exists.");

    return {
      message: "OK",
      data: user,
    };
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return "";
  }

  async remove(id: number) {
    const user = await this.checkUserExistsById(id);

    if (!user) throw new BadRequestException("User not exists.");

    await this.userRepository.remove(user);

    return { message: "User removed", data: user };
  }

  // CHECK USER BY USERNAME
  checkUserExistsByUsername = async (username: string) => {
    const user = await this.userRepository.findOneBy({ username });

    return user;
  };

  // CHECK USER BY EMAIL
  checkUserExistsByEmail = async (email: string) => {
    const user = await this.userRepository.findOneBy({ email });
    return user;
  };

  // CHECK USER BY ID
  checkUserExistsById = async (id: number) => {
    const user = await this.userRepository.findOneBy({ id });
    return user;
  };
}
