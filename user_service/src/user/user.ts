import {
  AutoIncrement,
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';

@Table
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare nome: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare cpf: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare telefone: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare matricula: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare senha: string;
}
