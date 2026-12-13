
const Company = require("../models/companyModel");
const Technology = require("../models/technologyModel");
const Job = require("../models/jobModel");
const User = require("../models/userModel");
const JobTechnology = require("../models/jobTechnology");

module.exports = {

    showCompanies: async (req, res) => {
        return res.render("admin/companies", {
            companies: await Company.getAll(),
        });
    },
    showTechnologies: async (req, res) => {
        res.render("admin/technologies", {
            technologies: await Technology.getAll()
        });
    },

    showJobs: async (req, res) => {
        const [jobs, users, companies, technologies] = await Promise.all([
            Job.getAll(),
            User.getAll(),
            Company.getAll(),
            Technology.getAll(),
        ]);
        return res.render("admin/jobs", {
            jobs, users, companies, technologies
        });
    },

    createCompany: (req, res) => {
        Company.create(req.body.name);
        return res.redirect("/admin/companies");
    },

    createTechnology: (req, res) => {
        Technology.create(req.body.name);
        return res.redirect("/admin/technologies");
    },

    createJob: async (req, res) => {
        console.log("BODY:", req.body);

        const jobData = {
            user_id: req.body.user_id,
            company_id: req.body.company_id,
            title: req.body.title,
            salary: req.body.salary || null,
            due_date: req.body.due_date,
        };

        const jobId = await Job.create(jobData);

        const techList = Array.isArray(req.body.technology)
        ? req.body.technology : req.body.technology
        ? [req.body.technology] : [];

        for (const techId of techList) {
                await JobTechnology.create(jobId, techId);
        }
        return res.redirect("/admin/jobs");
    },

    deleteTechnology: (req, res) => {
        const { id } = req.params;
        Technology.delete(id);
        return res.redirect("/admin/technologies");
    },
    deleteCompany: (req, res) => {
        const { id } = req.params;
        Company.delete(id);
        return res.redirect("/admin/companies");
    },
    deleteJob: async (req, res) => {
        const { id } = req.params;
        await Job.delete(id);
        return res.redirect("/admin/jobs");
    },
};