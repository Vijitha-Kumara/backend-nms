import Departments from '../models/department'
import BaseCtrl from './base'

export default class DepartmentsCtrl extends BaseCtrl {
  model = Departments

  listNames = async (req, res) => {
    try {
      const names = await this.model.distinct('departmentName');
      return res.status(200).json({ items: names });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  
  getAll = async (req, res) => {
    try {
      const obj = req.body ?? {};
      const sorting = obj.sorting ?? {};
      const paginator = obj.paginator ?? {};
      const filter = obj.filter ?? {};
      const allowedColumns = new Set(['userId', 'fullName', 'email', 'createdAt']);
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
                  { userId: new RegExp(searchTerm, 'i') },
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
}