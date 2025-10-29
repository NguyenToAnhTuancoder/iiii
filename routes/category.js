let express = require('express')
let router = express.Router()
let category = require('../schemas/category')

// 👉 CREATE
router.post('/', async (req, res) => {
    try {
        let data = await category.create(req.body)
        res.json({ message: 'Tạo danh mục thành công', data })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// 👉 READ (GET all)
router.get('/', async (req, res) => {
    try {
        let data = await category.find()
        res.json(data)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// 👉 UPDATE
router.put('/:id', async (req, res) => {
    try {
        let data = await category.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!data) return res.status(404).json({ message: 'Không tìm thấy danh mục' })
        res.json({ message: 'Cập nhật thành công', data })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// 👉 DELETE
router.delete('/:id', async (req, res) => {
    try {
        let data = await category.findByIdAndDelete(req.params.id)
        if (!data) return res.status(404).json({ message: 'Không tìm thấy danh mục' })
        res.json({ message: 'Xóa danh mục thành công', data })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

module.exports = router