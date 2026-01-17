import AccessTypes from '../models/access_type'
import BaseCtrl from './base'

export default class AccessTypesCtrl extends BaseCtrl {
  model = AccessTypes

    accessTypes = async (req, res) => {
    try {
      const names = await this.model.distinct('accessName');
      return res.status(200).json({ items: names });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };
}
