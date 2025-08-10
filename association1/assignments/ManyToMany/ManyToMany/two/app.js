import express from "express";
import sequelize from "./db.js";
import Employee from "./models/employee.js";
import Project from "./models/project.js";
import EmployeeProject from "./models/EmployeeProject.js";

const app = express();
app.use(express.json());


Employee.belongsToMany(Project, { through: EmployeeProject, foreignKey: 'employeeId' });
Project.belongsToMany(Employee, { through: EmployeeProject, foreignKey: 'projectId' });

await sequelize.sync({ force: true });


app.post("/employees", async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json(employee);
    } catch (err) {
        res.status(500).json({ error: "Could not create employee" });
    }
});


app.get("/employees", async (req, res) => {
    const employees = await Employee.findAll();
    res.json(employees);
});

app.get("/employees/:id", async (req, res) => {
    const emp = await Employee.findByPk(req.params.id, { include: Project });
    if (!emp) return res.status(404).send("Employee not found");
    res.json(emp);
});


app.put("/employees/:id", async (req, res) => {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) return res.status(404).send("Not found");
    await emp.update(req.body);
    res.json(emp);
});

app.delete("/employees/:id", async (req, res) => {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) return res.status(404).send("Not found");
    await emp.destroy();
    res.status(204).send();
});

app.post("/projects", async (req, res) => {
    try {
        const project = await Project.create(req.body);
        res.status(201).json(project);
    } catch {
        res.status(500).send("Error creating project");
    }
});

app.get("/projects", async (req, res) => {
    const projects = await Project.findAll();
    res.json(projects);
});

app.get("/projects/:id", async (req, res) => {
    const project = await Project.findByPk(req.params.id, { include: Employee });
    if (!project) return res.status(404).send("Not found");
    res.json(project);
});


app.put("/projects/:id", async (req, res) => {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).send("Not found");
    await project.update(req.body);
    res.json(project);
});

app.delete("/projects/:id", async (req, res) => {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).send("Not found");
    await project.destroy();
    res.status(204).send();
});

app.post("/assign-project", async (req, res) => {
    const { employeeId, projectIds } = req.body;
    const employee = await Employee.findByPk(employeeId);
    const projects = await Project.findAll({ where: { id: projectIds } });
    if (!employee || projects.length === 0) return res.status(404).send("Invalid IDs");
    await employee.addProjects(projects);
    res.send("Assigned successfully");
});

app.get("/employees/:id/projects", async (req, res) => {
    const employee = await Employee.findByPk(req.params.id, { include: Project });
    if (!employee) return res.status(404).send("Not found");
    res.json(employee.Projects);
});

app.get("/projects/:id/employees", async (req, res) => {
    const project = await Project.findByPk(req.params.id, { include: Employee });
    if (!project) return res.status(404).send("Not found");
    res.json(project.Employees);
});

app.delete("/unassign-project", async (req, res) => {
    const { employeeId, projectId } = req.body;
    const employee = await Employee.findByPk(employeeId);
    const project = await Project.findByPk(projectId);
    if (!employee || !project) return res.status(404).send("Invalid IDs");
    await employee.removeProject(project);
    res.send("Unassigned");
});

app.listen(3000, () => {
    console.log(" Server running at port 3000");
});
