import { Application } from 'egg';

export default (app: Application) => {
  const { STRING, INTEGER } = (app as any).Sequelize;
  const User = (app as any).model.define('user', {
    id: { type: INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: STRING(50), allowNull: false },
    email: { type: STRING(100), allowNull: false },
  });
  return User;
};
