module.exports = (sequelize, DataTypes) => {
  const Review = sequelize.define("review", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    scores: {
      type: DataTypes.JSON
    },
    feedback: {
      type: DataTypes.TEXT
    },
    status: {
      type: DataTypes.ENUM('draft', 'submitted'),
      defaultValue: 'draft'
    }
  }, {
    timestamps: true,
    createdAt: 'createdDate'
  });
  return Review;
};
