import Figure from "./Figure.js"
import User from "./User.js";

User.belongsTo(Figure, {foreignKey: 'fid'})
Figure.hasOne(User, {foreignKey: 'fid', onDelete:'CASCADE', hooks:true});

export {Figure, User};