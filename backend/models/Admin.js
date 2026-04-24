const mongoose = require('mongoose');
const { Schema } = mongoose;

// Admin schema for user management and system supervision
const AdminSchema = new Schema({
	username: {
		type: String,
		required: true,
		unique: true,
		trim: true
	},
	password: {
		type: String,
		required: true
	},
	email: {
		type: String,
		required: true,
		unique: true,
		trim: true
	},
	role: {
		type: String,
		default: 'admin',
		enum: ['admin']
	},
	createdAt: {
		type: Date,
		default: Date.now
	}
});

module.exports = mongoose.model('Admin', AdminSchema);
