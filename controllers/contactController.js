const Contact = require('../models/contacts');

const getAllContacts = async (req, res) => {
   //#swagger.tags=['Contacts']
    try {
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    } catch(error){
        res.status(500).json({message: error.message});
    }
};
const createContact = async (req,res) => {
    //#swagger.tags=['Contacts']
      /* #swagger.parameters['obj'] = {
        in: 'body',
        description: 'Contact data to update',
        required: true,
        schema: {
          $firstName: "Jane",
          $lastName: "Doe",
          $email: "janedoe@email.com",
          favoriteColor: "Green",
          birthday: "2000-01-01"
        }
  } */
    try{
        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
    } catch(error){
        res.status(500).json({message:error.message});
    }
};

const getContactId = async (req, res) => {
    //#swagger.tags=['Contacts']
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
    
};

const seedData = async(req, res) => {
    //#swagger.tags=['Contacts']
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
};

const updateContact = async(req,res) => {
    //#swagger.tags=['Contacts']
    /* #swagger.parameters['obj'] = {
        in: 'body',
        description: 'Contact data to update',
        required: true,
        schema: {
          $firstName: "Jane",
          $lastName: "Doe",
          $email: "janedoe@email.com",
          favoriteColor: "Green",
          birthday: "2000-01-01"
        }
  } */
    const { id } = req.params;
    try {
        const contact = await Contact.findByIdAndUpdate(id, req.body, {
            new: true, 
            runValidators: true
        });
        if(!contact){
            return res.status(404).json({message: 'Contact not found'});
        }
        res.status(200).json({message: 'Contact successfully updated', contact})
    } catch(error){
        res.status(500).json({message: error.message});
    }
}

const deleteContact = async(req,res) => {
    //#swagger.tags=['Contacts']
    const { id } = req.params;
    try {
        const contact = await Contact.findByIdAndDelete(id);
        if(!contact){
          return res.status(404).json({message: 'Contact not found'});  
        }
        res.status(200).json({message: 'Contact deleted successfully', contact});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

module.exports = {
    getAllContacts,
    getContactId,
    createContact,
    seedData,
    updateContact,
    deleteContact
}