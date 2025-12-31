export = {
  createUser: {
    name: { type: 'string', required: true, description: '用户名' },
    email: { type: 'string', required: true, description: '邮箱' },
  },
  User: {
    id: { type: 'integer', required: true, example: 1, description: 'ID' },
    name: { type: 'string', required: true, description: '用户名' },
    email: { type: 'string', required: true, description: '邮箱' },
  },
  UserList: {
    list: { type: 'array', itemType: 'User', required: true, description: '用户列表' },
  },
};
