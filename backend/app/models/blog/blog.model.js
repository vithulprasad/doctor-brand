module.exports = (sequelize, Sequelize) => {
  const Blogs = sequelize.define("Blogs", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    category_id: {
      type: Sequelize.INTEGER,
    },
    title: {
      type: Sequelize.STRING,
    },
    content: {
      type: Sequelize.TEXT,
    },
    date: {
      type: Sequelize.DATE,
    },
    image_ref: {
      type: Sequelize.INTEGER,
    },
    image: {
      type: Sequelize.STRING,
    },
    image_title: {
      type: Sequelize.STRING,
    },
    image_caption: {
      type: Sequelize.STRING,
    },
    image_description: {
      type: Sequelize.TEXT,
    },
    image_alt_text: {
      type: Sequelize.TEXT,
    },
    image_featured: {
      type: Sequelize.STRING,
    },
    categories: {
      type: Sequelize.STRING,
    },
    tags: {
      type: Sequelize.JSON,
    },
    kw: {
      type: Sequelize.STRING,
    },
    meta_title: {
      type: Sequelize.STRING,
    },
    meta_description: {
      type: Sequelize.TEXT,
    },
    status: {
        type: Sequelize.ENUM,
        values: ['publish', 'draft','private'],
        defaultValue:"publish"
    },
    author_username: {
      type: Sequelize.STRING,
    },
    slug: {
      type: Sequelize.STRING,
    },
    facebook: {
      type: Sequelize.STRING,
    },
    twitter: {
      type: Sequelize.STRING,
    },
    whatsapp: {
      type: Sequelize.STRING,
    },
    created_time: {
      type: Sequelize.DATE,
    },
    updated_time: {
      type: Sequelize.DATE,
    },
  });

  return Blogs;
};
