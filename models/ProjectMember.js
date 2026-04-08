module.exports = (sequelize, DataTypes) => {
  const ProjectMember = sequelize.define("project_member", {
    joinedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    timestamps: false
  });
  return ProjectMember;
};
