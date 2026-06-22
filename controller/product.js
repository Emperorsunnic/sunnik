const Product = require("../model.js/product.js");
const User = require("../model.js/user.Model.js");
//create product

exports.createProduct = async (req,res) =>{
    try {
        let{title,description,price,rating,image,quantity,createdBy } =
        req.body;
        const existingProduct = await Product.findOne({ title });
    if (existingProduct) {
        return res.status(400).json({
            success: false,
            message: "Title already Exist" ,
        });
    }
    const commodity = await Product.create({
        title,
        description,
        price,
        rating,
        image,
        quantity,
        createdBy,
    });
    res.status(201).json({
        success: true,
        message: "Product created Successful" ,
        commodity
    });
    } catch (error) {
      res.status(500) .json({
        success: false,
        message: error. message,
      });
    }
};

//get all product
exports.getAllProduct = async (req, res) => {
    try {
        const product = 
        await Product.find().populate(
            "createdBy" ,
            "userName email country gender" ,


        ).sort({ createdAt: -1});
        res.status(201).json({
            success: true,
            message: "Products retrieved Successful",
            count:product.length,
            product,
        });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
};