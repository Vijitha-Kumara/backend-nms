import Users from '../models/user';
import BaseCtrl from './base';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';

export default class UsersCtrl extends BaseCtrl {
  model = Users;

  login = async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }

      const user = await this.model
        .findOne({ email })
        .select('+password');

      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      if (user.status !== 'active') {
        return res.status(403).json({ message: 'User account is inactive' });
      }

      const accessToken = jwt.sign(
        {
          id: user._id,
          role: user.role,
        },
        process.env.JWT_SECRET || 'secret_key',
        { expiresIn: '1d' }
      );

      return res.status(200).json({
        message: 'Login successful',
        accessToken,
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  };

  getAll = async (req, res) => {
    try {
      const obj = req.body ?? {};
      const sorting = obj.sorting ?? {};
      const paginator = obj.paginator ?? {};
      const filter = obj.filter ?? {};
      const allowedColumns = new Set(['fullName', 'email', 'createdAt']);
      const column = allowedColumns.has(sorting.column) ? sorting.column : 'createdAt';
      const order = sorting.direction === 'asc' ? 1 : -1;
      const pageSize = Number(paginator.pageSize) > 0 ? Number(paginator.pageSize) : 10;
      const page = Number(paginator.page) > 0 ? Number(paginator.page) : 1;
      const skip = (page - 1) * pageSize;
      const searchTerm = typeof obj.searchTerm === 'string' ? obj.searchTerm.trim() : '';
      let docs;
      let total;
      if (searchTerm) {
        let query =
        {
          $and: [
            {
              $or: [  
                { fullName: new RegExp(searchTerm, 'i') },
                { email: new RegExp(searchTerm, 'i') },
              ],
            },
            filter,
          ],
        };
        docs = await this.model.find(query).sort({ [column]: order }).limit(pageSize).skip(skip);
        total = await this.model.find(query).countDocuments();
      } else {
        docs = await this.model.find(filter).sort({ [column]: order }).limit(pageSize).skip(skip);
        total = await this.model.find(filter).countDocuments();
      }
      return res.status(200).json({ items: docs, total: total });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };



  createUser = async (req, res) => {
    try {
      const {fullName, phoneNumber, email, password,ip,location,notification,createdBy } = req.body;
      req.body.id = uuid();

      if (!fullName || !email || !password || !phoneNumber) {
        return res.status(400).json({
          message: 'Full name, email and password are required',
        });
      }

      const existingUser = await this.model.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          message: 'User already exists',
        });
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);

      // 4️⃣ Create user
      const user = new this.model({
        id: req.body.id,
        fullName,
        phoneNumber,
        email,
        password: hashedPassword,
        ip,
        location,
        notification,
        createdBy,
        role: 'user',
        status: 'active',
      });

      await user.save();
      return res.status(201).json({
        message: 'User created successfully',
        user: {
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  };

  updatefromBody = async (req, res) => {
    try {
      await this.model.findOneAndUpdate({ id: req.body.id }, req.body);
      const safeBody = { ...req.body };
      delete safeBody.password;
      return res.status(200).json(safeBody);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  updatefromParam = async (req, res) => {
    try {
      await this.model.findOneAndUpdate({ id: req.params.id }, req.body);
      const safeBody = { ...req.body };
      delete safeBody.password;
      return res.status(200).json(safeBody);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };
}
