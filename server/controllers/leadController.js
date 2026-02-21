const Lead = require('../models/Lead');
const { Op } = require('sequelize');

const getLeads = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    
    let where = {};
    
    if (status && status !== 'all') {
      where.status = status;
    }
    
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;
    
    const { count, rows: leads } = await Lead.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: limitNum,
      offset
    });
    
    res.json({
      leads,
      total: count,
      page: pageNum,
      pages: Math.ceil(count / limitNum)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (lead) {
      res.json(lead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createLead = async (req, res) => {
  try {
    const { name, email, phone, source, message } = req.body;
    
    const notes = message ? [{ text: message, createdAt: new Date() }] : [];
    
    const lead = await Lead.create({
      name,
      email,
      phone,
      source: source || 'website',
      status: 'new',
      notes
    });
    
    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateLead = async (req, res) => {
  try {
    const { name, email, phone, source, status } = req.body;
    
    const lead = await Lead.findByPk(req.params.id);
    
    if (lead) {
      lead.name = name || lead.name;
      lead.email = email || lead.email;
      lead.phone = phone || lead.phone;
      lead.source = source || lead.source;
      lead.status = status || lead.status;
      
      await lead.save();
      res.json(lead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (lead) {
      await lead.destroy();
      res.json({ message: 'Lead removed' });
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addNote = async (req, res) => {
  try {
    const { text } = req.body;
    
    const lead = await Lead.findByPk(req.params.id);
    
    if (lead) {
      const notes = lead.notes || [];
      notes.push({ text, createdAt: new Date() });
      lead.notes = notes;
      await lead.save();
      res.json(lead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStats = async (req, res) => {
  try {
    const total = await Lead.count();
    const newLeads = await Lead.count({ where: { status: 'new' } });
    const contacted = await Lead.count({ where: { status: 'contacted' } });
    const converted = await Lead.count({ where: { status: 'converted' } });
    
    res.json({
      total,
      new: newLeads,
      contacted,
      converted
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  addNote,
  getStats
};
