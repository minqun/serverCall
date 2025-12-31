import { Application } from 'egg';

export default (app: Application) => {
  app.beforeStart(async () => {
    const sequelize = (app as any).model?.sequelize;
    if (sequelize) {
      await sequelize.sync();
    }
  });
};
