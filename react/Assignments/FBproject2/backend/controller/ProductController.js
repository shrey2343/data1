import Product2 from "../model/Product.js";

export const setProduct = async (req, res) => {
    try {
        const stu = await Product2.create(req.body);
        res.send(stu);
    } catch (error) {
        console.log(error);
        res.status(404).send("some error is there");
    }
}

export const getProduct = async (req, res) => {
    try {
        const stu = await Product2.findAll();
        res.send(stu);
    } catch (error) {
        console.log(error);
        res.status(404).send("some error is there");
    }
}


export const updateProduct = async (req, res) => {
    try {
        const stu = await Product2.update(req.body, {
            where: {
                id: req.params.id
            }
        });
        res.send("updated");
    } catch (error) {
        console.log(error);
        res.status(404).send("some error is there");
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const stu = await Product2.destroy({
            where: {
                id: req.params.id
            }
        });
        res.send("deleted");
    } catch (error) {
        console.log(error);
        res.status(404).send("some error is there");
    }
}

