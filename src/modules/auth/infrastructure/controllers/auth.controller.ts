import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoginOrRegisterUseCase } from '../../application/use-cases/login-or-register.use-case';
import { FirebaseLoginUseCase } from '../../application/use-cases/firebase-login.use-case';
import { FirebaseLoginDto } from '../dto/firebase-login.dto';
import { LoginDto } from '../dto/login.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginOrRegisterUseCase: LoginOrRegisterUseCase,
    private readonly firebaseLoginUseCase: FirebaseLoginUseCase,
  ) {}

  @Post('email-login')
  @ApiOperation({
    summary: 'Login by email or create the user when the client confirms it',
  })
  login(@Body() payload: LoginDto) {
    return this.loginOrRegisterUseCase.execute(
      payload.email,
      payload.createIfMissing,
    );
  }

  @Post('firebase-login')
  @ApiOperation({
    summary: 'Login or register using a Firebase ID token',
  })
  firebaseLogin(@Body() payload: FirebaseLoginDto) {
    return this.firebaseLoginUseCase.execute(payload.idToken);
  }
}
