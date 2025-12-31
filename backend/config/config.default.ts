import dotenv from 'dotenv';
import { EggAppConfig, EggAppInfo, PowerPartial } from 'egg';

export default (appInfo: EggAppInfo) => {
  const envFile = process.env.NODE_ENV === 'production' ? `${appInfo.baseDir}/../.env.production` : `${appInfo.baseDir}/.env`;
  dotenv.config({ path: envFile });
  const config = {} as PowerPartial<EggAppConfig>;

  // override config from framework / plugin
  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_1767091117316_5244';

  // add your egg config in here
  config.middleware = [];

  // change multipart mode to file
  // @see https://github.com/eggjs/multipart/blob/master/src/config/config.default.ts#L104
  config.multipart = {
    mode: 'file',
  };

  // add your special config in here
  // Usage: `app.config.bizConfig.sourceUrl`
  const bizConfig = {
    sourceUrl: `https://github.com/eggjs/examples/tree/master/${appInfo.name}`,
  };

  const dialect = process.env.DB_DIALECT || 'sqlite';
  const sequelizeCommon = {
    dialect,
    logging: process.env.DB_LOGGING === 'true' ? console.log : false,
    timezone: process.env.DB_TIMEZONE || '+08:00',
    define: {
      underscored: true,
      freezeTableName: true,
      charset: process.env.DB_CHARSET || 'utf8mb4',
      collate: process.env.DB_COLLATE || 'utf8mb4_unicode_ci',
    },
  } as any;

  let sequelize: any;
  if (dialect === 'sqlite') {
    sequelize = {
      ...sequelizeCommon,
      storage: process.env.DB_SQLITE_PATH || `${appInfo.baseDir}/runtime/db.sqlite`,
    };
  } else {
    sequelize = {
      ...sequelizeCommon,
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      database: process.env.DB_NAME || 'app',
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      dialectOptions: {
        charset: process.env.DB_CHARSET || 'utf8mb4',
      },
    };
  }

  (config as any).sequelize = sequelize;

  (config as any).swaggerdoc = {
    dirScanner: './app/controller',
    apiInfo: {
      title: 'serverCall API',
      description: 'swagger-ui for egg',
      version: '1.0.0',
    },
    schemes: [ 'http', 'https' ],
    consumes: [ 'application/json' ],
    produces: [ 'application/json' ],
    enableSecurity: false,
    routerMap: true,
    enable: true,
  };

  // the return config will combines to EggAppConfig
  return {
    ...config,
    bizConfig,
  };
};
