const dbConfig = require('../config/db.js');
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool,
  logging: false
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Models
db.User = require('./User.js')(sequelize, DataTypes);
db.Assignment = require('./Assignment.js')(sequelize, DataTypes);
db.Project = require('./Project.js')(sequelize, DataTypes);
db.ProjectMember = require('./ProjectMember.js')(sequelize, DataTypes);
db.File = require('./File.js')(sequelize, DataTypes);
db.Review = require('./Review.js')(sequelize, DataTypes);

// Associations

// User -> Assignment (Teacher created)
db.User.hasMany(db.Assignment, { foreignKey: 'createdBy', as: 'assignments' });
db.Assignment.belongsTo(db.User, { foreignKey: 'createdBy', as: 'teacher' });

// Assignment -> Project
db.Assignment.hasMany(db.Project, { foreignKey: 'assignmentId', as: 'projects' });
db.Project.belongsTo(db.Assignment, { foreignKey: 'assignmentId', as: 'assignment' });

// Project <-> User (Project Members) M:N mapping using explicit model
db.Project.belongsToMany(db.User, { through: db.ProjectMember, foreignKey: 'projectId', as: 'members' });
db.User.belongsToMany(db.Project, { through: db.ProjectMember, foreignKey: 'userId', as: 'projects' });

// Project -> File
db.Project.hasMany(db.File, { foreignKey: 'projectId', as: 'files' });
db.File.belongsTo(db.Project, { foreignKey: 'projectId', as: 'project' });

// User -> File (Who uploaded)
db.User.hasMany(db.File, { foreignKey: 'uploadedBy' });
db.File.belongsTo(db.User, { foreignKey: 'uploadedBy', as: 'uploader' });

// Project -> Review
db.Project.hasMany(db.Review, { foreignKey: 'projectId', as: 'reviews' });
db.Review.belongsTo(db.Project, { foreignKey: 'projectId', as: 'project' });

// User -> Review (Who reviewed)
db.User.hasMany(db.Review, { foreignKey: 'reviewedBy' });
db.Review.belongsTo(db.User, { foreignKey: 'reviewedBy', as: 'reviewer' });

module.exports = db;
