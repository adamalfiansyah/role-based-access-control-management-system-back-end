import jwt from 'jsonwebtoken';

class Jwt {
  private secret: jwt.Secret;
  private expiresIn: any; //SAAT REKAMAN VIDEO : JELASKANN KENAPA ANY?

  constructor(secret: jwt.Secret, expiresIn?: string) {
    this.secret = secret;
    this.expiresIn = expiresIn; // Set default expiration time to 1 hour
  }

  generateToken(payload: object): string {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }
}
export default Jwt;
