module.exports = (sequelize, DataTypes) => {
  const Assignment = sequelize.define("assignment", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    dueDate: {
      type: DataTypes.DATE
    },
    status: {
      type: DataTypes.ENUM('draft', 'active', 'closed'),
      defaultValue: 'active'
    },
    rubric: {
      type: DataTypes.JSON
    }
  }, {
    timestamps: true
  });

  return Assignment;
};
