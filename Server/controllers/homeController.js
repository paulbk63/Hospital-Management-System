//import React from 'react'

const homeController = (req,res) => {
    
    try {
    res.send("welcome to hospital management api")
    }

    catch(error)
    {
        res.status(500).json({
            message: error.message,
        })
    }
    };

module.exports = homeController;