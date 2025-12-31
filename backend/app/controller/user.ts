import { Controller } from 'egg';

/**
 * @Controller user
 */
export default class UserController extends Controller {
  /**
   * @Router GET /users
   * @Summary 获取用户列表
   * @Response 200 UserList ok
   */
  async index() {
    const model = (this.app as any).model;
    const User = model.User || model.models?.User || model.models?.user;
    const users = await User.findAll();
    this.ctx.body = { list: users };
  }

  /**
   * @Router POST /users
   * @Summary 创建用户
   * @Request body createUser createUser
   * @Response 200 User ok
   */
  async create() {
    const { name, email } = this.ctx.request.body;
    const model = (this.app as any).model;
    const User = model.User || model.models?.User || model.models?.user;
    const user = await User.create({ name, email });
    this.ctx.body = user;
  }
}
