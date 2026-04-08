module.exports = (sequelize, DataTypes) => {
  const File = sequelize.define("file", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    url: {
      type: DataTypes.STRING
    },
    fileSize: {
      type: DataTypes.INTEGER
    }
  }, {
    timestamps: true,
    createdAt: 'uploadedDate',
    updatedAt: false
  });
  return File;
};
