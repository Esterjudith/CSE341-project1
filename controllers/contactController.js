const Contact = require('../models/contacts');

const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    } catch(error){
        res.status(500).json({message: error.message});
    }
};
const createContact = async (req,res) => {
    try{
        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
    } catch(error){
        res.status(500).json({message:error.message});
    }
}

const getContactId = async (req, res) => {
    const { id } = req.params;
    try {
        const contact = await Contact.findById(id);
        if(!contact){
            return res.status(404).json({message: 'no contacts found'});
        }
        res.status(200).json(contact)
    } catch(error){
        res.status(500).json({message: error.message});
    }
    
}

const seedData = async(req, res) => {
    try {
        const contact = new Contact({
            firstName: 'Judy',
            lastName: 'Hanson', 
            email: 'jhanson@byupathway.edu',
            favoriteColor: 'Blue', 
            birthday: '12/4/1998'
        });
        await contact.save();
        res.status(201).json(contact);
    } catch(error) {
        res.status(500).json({message: error.message});
    }
}

module.exports = {
    getAllContacts,
    getContactId,
    createContact,
    seedData
}