const db = require('../models');
const Project = db.Project;

// @desc    Create a project
// @route   POST /api/projects
exports.createProject = async (req, res, next) => {
  try {
    const { title, description, assignmentId, members } = req.body;
    const project = await Project.create({ 
      title, 
      description, 
      assignmentId 
    });

    if (members && members.length > 0) {
      await project.setMembers(members);
    }

    res.status(201).json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all projects
// @route   GET /api/projects
exports.getProjects = async (req, res, next) => {
  try {
    const projects = await Project.findAll({
      include: ['members', 'assignment']
    });
    res.status(200).json({ success: true, projects });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
exports.getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: ['members', 'files', 'reviews', 'assignment']
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const { title, description, progress, status } = req.body;
    await project.update({ title, description, progress, status });

    res.status(200).json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    await project.destroy();
    res.status(200).json({ success: true, message: 'Project removed' });
  } catch (error) {
    next(error);
  }
};
