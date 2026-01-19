import { v4 as uuid } from 'uuid'
import AccessRequests from '../models/access_request'
import BaseCtrl from './base'

export default class AccessRequestsCtrl extends BaseCtrl {
  model = AccessRequests

      accessTypes = async (req, res) => {
    try {
      const names = await this.model.distinct('accessName');
      return res.status(200).json({ items: names });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  };

  private generateRequestRefNo = async () => {
    let refNo = ''
    let exists = true

    while (exists) {
      const last = await this.model
        .findOne({ requestRefNo: { $type: 'string', $ne: '' } })
        .sort({ createdAt: -1 })
        .lean()
      let nextNumber = 1
      if (last?.requestRefNo) {
        const match = String(last.requestRefNo).match(/(\d+)$/)
        if (match) {
          nextNumber = parseInt(match[1], 10) + 1
        }
      }
      const next = nextNumber.toString().padStart(6, '0')
      refNo = `AR-${next}`
      exists = Boolean(await this.model.exists({ requestRefNo: refNo }))
    }

    return refNo
  }

  insert = async (req, res) => {
    try {
      req.body.id = uuid()
      if (!req.body.requestRefNo) {
        req.body.requestRefNo = await this.generateRequestRefNo()
      }
      const obj = await new this.model(req.body).save()
      return res.status(200).json(obj)
    } catch (err) {
      return res.status(400).json({ error: err.message })
    }
  }

  getNextRefNo = async (req, res) => {
    try {
      const requestRefNo = await this.generateRequestRefNo()
      return res.status(200).json({ requestRefNo })
    } catch (err) {
      return res.status(400).json({ error: err.message })
    }
  }

}
