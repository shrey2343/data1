import express from 'express';
import mongoose from 'mongoose';
import Employee from './models/Employees.js'; 
import Project from './models/Project.js';

const app = express();
app.use(express.json());
mongoose.connect('mongodb://127.0.0.1:27017/newdb').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});


app.post('/employees', async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    console.error(err);
    res.status(400).send('Error creating employee');
  }
});


app.get('/employees', async (req, res) => {
  try {
    const employees = await Employee.find().populate('projects');
    res.json(employees);
  } catch (err) {
    res.status(500).send('Error fetching employees');
  }
});


app.get('/employees/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('projects');
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    res.status(500).send('Error fetching employee');
  }
});

app.put('/employees/:id', async (req, res) => {
  try {
    const { name, email, position } = req.body;
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, email, position },
      { new: true, runValidators: true }
    );
    if (!updatedEmployee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({
      message: 'Employee updated successfully',
      employee: updatedEmployee
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.delete('/employees/:id', async (req, res) => {
  try {
    const employeeId = req.params.id;

    const employee = await Employee.findById(employeeId);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await Project.updateMany({ employees: employeeId }, { $pull: { employees: employeeId } });

    await Employee.findByIdAndDelete(employeeId);

    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.post('/projects', async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).send('Error creating project');
  }
});


app.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().populate('employees');
    res.json(projects);
  } catch (err) {
    res.status(500).send('Error fetching projects');
    console.log(err)
  }
});


app.get('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('employees');
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).send('Error fetching project');
  }
});

app.put('/projects/:id', async (req, res) => {
  try {
    const { name, description, deadline } = req.body;
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description, deadline },
      { new: true, runValidators: true }
    );
    if (!updatedProject) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json({
      message: 'Project updated successfully',
      project: updatedProject
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.delete('/projects/:id', async (req, res) => {
  try {
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    await Employee.updateMany({ projects: projectId }, { $pull: { projects: projectId } });

    await Project.findByIdAndDelete(projectId);

    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post('/assign-project', async (req, res) => {
  try {
    const { employeeId, projectId } = req.body;

    const employee = await Employee.findById(employeeId);
    const project = await Project.findById(projectId);

    if (!employee || !project) {
      return res.status(404).json({ message: 'Employee or project not found' });
    }

    if (!employee.projects.includes(projectId)) {
      employee.projects.push(projectId);
      await employee.save();
    }

    if (!project.employees.includes(employeeId)) {
      project.employees.push(employeeId);
      await project.save();
    }

    res.json({ message: 'Employee assigned to project successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error assigning project' });
  }
});


app.delete('/unassign-project', async (req, res) => {
  try {
    const { employeeId, projectId } = req.body;

    await Employee.findByIdAndUpdate(employeeId, { $pull: { projects: projectId } });
    await Project.findByIdAndUpdate(projectId, { $pull: { employees: employeeId } });

    res.json({ message: 'Employee removed from project' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/employees/:id/projects', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('projects');
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    res.json({
      employeeId: employee._id,
      employeeName: employee.name,
      projects: employee.projects
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get('/projects/:id/employees', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('employees');
    if (!project) return res.status(404).json({ message: 'Project not found' });

    res.json({
      projectId: project._id,
      projectName: project.name,
      employees: project.employees
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.listen(3000, () => {
  console.log('Server started on port 3000 🚀');
});
