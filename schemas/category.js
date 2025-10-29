const mongoose = require('mongoose');
const categorySchema = new mongoose.Schema({
    name:{ type:String , required:[true,"ten danh muc khong duoc de trong"], unique:true}
},{timestamps:true});
module.exports = mongoose.model('category', categorySchema);