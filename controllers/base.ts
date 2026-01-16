import { v4 as uuid } from 'uuid';
abstract class BaseCtrl {
  abstract model: any;

  // Get all
  getAll = async (req, res) => {
    try {
      const docs = await this.model.find({});
      const total = this.count(req, res);
      return res.status(200).json({ items: docs, total: total });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  getAllByFilter = async (req, res) => {
    try {
      const docs = await this.model.find(req.body.param, req.body.fetch);
      console.log(docs);
      return res.status(200).json(docs);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  // Count all
  count = async (req, res) => {
    try {
      const count = await this.model.countDocuments();
      return res.status(200).json(count);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  // Insert
  insert = async (req, res) => {
    try {
      req.body.id = uuid();
      //req.body.userId = uuid();
      const obj = await new this.model(req.body).save();

      return res.status(200).json(obj);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  insertBulk = async (req, res) => {
    try {
      const obj = await this.model.insertMany(req.body);
      res.status(201).json(obj);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  // Get by id
  get = async (req, res) => {
    try {
      const obj = await this.model.findOne({ id: req.params.id });
      return res.status(200).json(obj);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  };

  // Update by id
  updatefromBody = async (req, res) => {
    try {
      await this.model.findOneAndUpdate({ id: req.body.id }, req.body);
      return res.status(200).json(req.body);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  // Update by id
  updatefromParam = async (req, res) => {
    try {
      await this.model.findOneAndUpdate({ id: req.params.id }, req.body);
      return res.status(200).json(req.body);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  // Delete by id
  delete = async (req, res) => {
    try {
      const obj = await this.model.findOneAndDelete({ id: req.params.id });
      return res.status(200).json(obj);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };
}

export default BaseCtrl;
